const express = require("express");
const axios = require("axios");
const router = express.Router();
const ML_SERVICE_URL = (
  process.env.ML_SERVICE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

// POST /api/predict-price
// Predict current market price for a crop in a district
router.post("/predict-price", async (req, res) => {
  try {
    const { crop, district } = req.body;

    if (!crop || !district) {
      return res.status(400).json({ 
        success: false, 
        message: "Crop and district are required" 
      });
    }

    // Call FastAPI ML service
    const mlResponse = await axios.post(
      `${ML_SERVICE_URL}/predict-current`,
      {
        crop,
        district,
      }
    );

    // Return prediction to frontend
    res.status(200).json({
      success: true,
      data: mlResponse.data,
    });
  } catch (error) {
    console.error("Price prediction error:", error);
    
    if (error.response) {
      // ML service returned an error
      return res.status(error.response.status).json({
        success: false,
        message:
          error.response.data.error ||
          error.response.data.detail ||
          "Failed to get prediction",
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
});

module.exports = router;
