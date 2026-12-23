const assert = require("node:assert/strict");
const { once } = require("node:events");
const test = require("node:test");
const mongoose = require("mongoose");

process.env.PORT = "5077";
process.env.CLIENT_ORIGINS =
  " https://shop.example.test, https://admin.example.test ";

const connectionModule = require.resolve("../db/connection");
const connectDB = require(connectionModule);
require.cache[connectionModule].exports = () => Promise.resolve();

const { server, io, clientOrigins } = require("../index");

test("Socket.IO receives the configured client origins", () => {
  assert.deepEqual(clientOrigins, [
    "https://shop.example.test",
    "https://admin.example.test",
  ]);
  assert.deepEqual(io.engine.opts.cors.origin, clientOrigins);
});

test("health reports whether MongoDB is connected", async () => {
  if (!server.listening) {
    await once(server, "listening");
  }
  const previousReadyState = mongoose.connection.readyState;
  const url = `http://127.0.0.1:${server.address().port}/health`;

  try {
    mongoose.connection.readyState = 0;
    const disconnected = await fetch(url);
    assert.equal(disconnected.status, 503);
    assert.deepEqual(await disconnected.json(), { status: "unavailable" });

    mongoose.connection.readyState = 1;
    const connected = await fetch(url);
    assert.equal(connected.status, 200);
    assert.deepEqual(await connected.json(), { status: "ok" });
  } finally {
    mongoose.connection.readyState = previousReadyState;
  }
});

test.after(async () => {
  if (server.listening) {
    await new Promise((resolve) => io.close(resolve));
  }
  require.cache[connectionModule].exports = connectDB;
});
