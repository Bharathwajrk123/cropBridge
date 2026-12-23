import pandas as pd
import pytest
from fastapi.testclient import TestClient

import app as ml_service


client = TestClient(ml_service.app)


def test_health_returns_ok():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_prediction_uses_available_market_history():
    row = ml_service.df.dropna(subset=["Commodity", "District"]).iloc[0]

    response = client.post(
        "/predict-current",
        json={"crop": str(row["Commodity"]), "district": str(row["District"])},
    )

    assert response.status_code == 200
    body = response.json()
    assert body["predictedPrice"] > 0
    assert body["lower"] <= body["predictedPrice"] <= body["upper"]
    assert body["nextDate"]


def test_prediction_returns_not_found_without_matching_market_data():
    response = client.post(
        "/predict-current",
        json={"crop": "__missing_crop__", "district": "__missing_district__"},
    )

    assert response.status_code == 404
    assert response.json()["detail"] == "No data available for that crop and district"


def test_prediction_rejects_insufficient_market_history(monkeypatch):
    monkeypatch.setattr(
        ml_service,
        "df",
        pd.DataFrame(
            [
                {
                    "Commodity": "Test crop",
                    "District": "Test district",
                    "Arrival_Date": pd.Timestamp("2026-01-01"),
                    "Modal Price": 100,
                }
            ]
        ),
    )

    response = client.post(
        "/predict-current",
        json={"crop": "Test crop", "district": "Test district"},
    )

    assert response.status_code == 422
    assert response.json()["detail"] == "Not enough history to predict"


def test_prediction_requires_crop_and_district():
    response = client.post("/predict-current", json={"crop": "Test crop"})

    assert response.status_code == 422
