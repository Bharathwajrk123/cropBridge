const assert = require("node:assert/strict");
const test = require("node:test");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = "cropbridge-auth-test-secret";
process.env.JWT_EXPIRE = "90d";

const User = require("../models/UserModel");
const authController = require("../controllers/authController");
const { verifyToken } = require("../utils/authMiddleware");

const createResponse = () => ({
  statusCode: 200,
  body: null,
  status(statusCode) {
    this.statusCode = statusCode;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
});

test("registration creates a user and returns a verifiable token", async () => {
  const originalFindOne = User.findOne;
  const originalCreate = User.create;
  const user = {
    _id: "user-123",
    name: "Test Farmer",
    email: "farmer@example.test",
    role: "farmer",
    phone: "555-0100",
    address: {},
  };
  User.findOne = async () => null;
  User.create = async () => user;

  try {
    const res = createResponse();
    await authController.register(
      {
        body: {
          name: user.name,
          email: user.email,
          password: "test-password",
          role: user.role,
          phone: user.phone,
          address: user.address,
        },
      },
      res
    );

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.user.email, user.email);
    assert.equal(jwt.verify(res.body.token, process.env.JWT_SECRET).id, user._id);
  } finally {
    User.findOne = originalFindOne;
    User.create = originalCreate;
  }
});

test("login checks the password and returns a verifiable token", async () => {
  const originalFindOne = User.findOne;
  const user = {
    _id: "user-456",
    name: "Test Consumer",
    email: "consumer@example.test",
    role: "consumer",
    phone: "",
    address: {},
    matchPassword: async (password) => password === "test-password",
  };
  User.findOne = () => ({
    select: async (projection) => {
      assert.equal(projection, "+password");
      return user;
    },
  });

  try {
    const res = createResponse();
    await authController.login(
      { body: { email: user.email, password: "test-password" } },
      res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.user.email, user.email);
    assert.equal(jwt.verify(res.body.token, process.env.JWT_SECRET).id, user._id);
  } finally {
    User.findOne = originalFindOne;
  }
});

test("protected routes reject requests without a bearer token", async () => {
  const res = createResponse();
  let nextCalled = false;

  await verifyToken({ headers: {} }, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 401);
  assert.equal(res.body.message, "Not authorized, no token");
  assert.equal(nextCalled, false);
});

test("protected routes reject expired tokens", async () => {
  const token = jwt.sign({ id: "user-789" }, process.env.JWT_SECRET, {
    expiresIn: -1,
  });
  const res = createResponse();
  let nextCalled = false;
  const originalConsoleError = console.error;
  console.error = () => {};

  try {
    await verifyToken(
      { headers: { authorization: `Bearer ${token}` } },
      res,
      () => {
        nextCalled = true;
      }
    );
  } finally {
    console.error = originalConsoleError;
  }

  assert.equal(res.statusCode, 401);
  assert.equal(res.body.message, "Not authorized, token failed");
  assert.equal(nextCalled, false);
});

test("protected routes attach the user for a valid token", async () => {
  const originalFindById = User.findById;
  const user = { _id: "user-987", role: "consumer" };
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  User.findById = () => ({
    select: async (projection) => {
      assert.equal(projection, "-password");
      return user;
    },
  });

  try {
    const res = createResponse();
    let nextCalled = false;
    await verifyToken(
      { headers: { authorization: `Bearer ${token}` } },
      res,
      () => {
        nextCalled = true;
      }
    );

    assert.equal(nextCalled, true);
    assert.equal(res.statusCode, 200);
  } finally {
    User.findById = originalFindById;
  }
});
