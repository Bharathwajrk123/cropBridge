const assert = require("node:assert/strict");
const { once } = require("node:events");
const express = require("express");
const test = require("node:test");
const axios = require("axios");

process.env.ML_SERVICE_URL = "http://ml-service:8000///";
const priceRoutes = require("../routes/priceRoutes");

const app = express();
app.use(express.json());
app.use("/api/price", priceRoutes);

let server;
const originalPost = axios.post;
const originalConsoleError = console.error;

test.before(async () => {
  server = app.listen(0);
  await once(server, "listening");
  console.error = () => {};
});

test.after(async () => {
  axios.post = originalPost;
  console.error = originalConsoleError;
  await new Promise((resolve) => server.close(resolve));
});

const requestPrediction = (body) =>
  fetch(`http://127.0.0.1:${server.address().port}/api/price/predict-price`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

test("prediction requires both crop and district", async () => {
  let called = false;
  axios.post = async () => {
    called = true;
  };

  const response = await requestPrediction({ crop: "wheat" });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    message: "Crop and district are required",
  });
  assert.equal(called, false);
});

test("prediction forwards input to the ML service and returns its response", async () => {
  const prediction = { predictedPrice: 42 };
  let request;
  axios.post = async (...args) => {
    request = args;
    return { data: prediction };
  };

  const response = await requestPrediction({
    crop: "wheat",
    district: "North",
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true, data: prediction });
  assert.deepEqual(request, [
    "http://ml-service:8000/predict-current",
    { crop: "wheat", district: "North" },
  ]);
});

test("prediction forwards ML service error details", async () => {
  axios.post = async () => {
    throw Object.assign(new Error("not found"), {
      response: {
        status: 404,
        data: { detail: "No matching data" },
      },
    });
  };

  const response = await requestPrediction({
    crop: "wheat",
    district: "North",
  });

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), {
    success: false,
    message: "No matching data",
  });
});

test("prediction returns a 500 for transport errors", async () => {
  axios.post = async () => {
    throw new Error("connection refused");
  };

  const response = await requestPrediction({
    crop: "wheat",
    district: "North",
  });

  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), {
    success: false,
    message: "Internal server error",
    error: "connection refused",
  });
});
