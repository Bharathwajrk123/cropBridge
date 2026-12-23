import numpy as np
import pandas as pd
import pytest

import train_xgboost_model as trainer


def test_load_and_clean_drops_invalid_rows_and_sorts_dates(tmp_path):
    source = tmp_path / "prices.csv"
    pd.DataFrame(
        [
            {"Arrival_Date": "03-01-2025", "Modal Price": 30},
            {"Arrival_Date": "invalid", "Modal Price": 20},
            {"Arrival_Date": "01-01-2025", "Modal Price": 10},
            {"Arrival_Date": "02-01-2025", "Modal Price": None},
        ]
    ).to_csv(source, index=False)

    result = trainer.load_and_clean(str(source))

    assert result["Arrival_Date"].is_monotonic_increasing
    assert result["Modal Price"].tolist() == [10, 30]


def test_filter_crop_district_selects_rows_and_rejects_missing_market():
    data = pd.DataFrame(
        [
            {"Commodity": "Rice", "District": "A", "price": 10},
            {"Commodity": "Rice", "District": "B", "price": 20},
        ]
    )

    selected = trainer.filter_crop_district(data, "Rice", "A")

    assert selected["price"].tolist() == [10]
    with pytest.raises(ValueError, match="No rows found"):
        trainer.filter_crop_district(data, "Wheat", "A")


def test_aggregate_daily_price_averages_same_day_markets():
    data = pd.DataFrame(
        {
            "Arrival_Date": pd.to_datetime(
                ["2025-01-02", "2025-01-01", "2025-01-02"]
            ),
            "Modal Price": [20, 10, 40],
        }
    )

    result = trainer.aggregate_daily_price(data)

    assert result["Arrival_Date"].is_monotonic_increasing
    assert result["price"].tolist() == [10, 30]


def test_create_features_adds_lag_and_calendar_columns():
    daily = pd.DataFrame(
        {
            "Arrival_Date": pd.date_range("2025-01-01", periods=4),
            "price": [10, 20, 30, 40],
        }
    )

    result = trainer.create_features(daily)

    assert result["price_lag_1"].tolist() == [10, 20, 30]
    assert result["month"].tolist() == [1, 1, 1]
    assert result["day_of_week"].tolist() == [3, 4, 5]


def test_time_split_preserves_order_and_rejects_insufficient_rows():
    features = pd.DataFrame(
        {
            "price_lag_1": range(10),
            "month": [1] * 10,
            "day_of_week": [0] * 10,
            "price": range(10, 20),
        }
    )

    X_train, X_test, y_train, y_test, feature_cols = (
        trainer.train_test_split_time(features)
    )

    assert feature_cols == ["price_lag_1", "month", "day_of_week"]
    assert len(X_train) == len(y_train) == 8
    assert len(X_test) == len(y_test) == 2
    assert X_train["price_lag_1"].max() < X_test["price_lag_1"].min()

    with pytest.raises(ValueError, match="Not enough data"):
        trainer.train_test_split_time(features.iloc[:3])


def test_train_xgboost_fits_and_predicts_synthetic_history():
    X = pd.DataFrame(
        {
            "price_lag_1": range(8),
            "month": [1, 2] * 4,
            "day_of_week": [0, 1, 2, 3] * 2,
        }
    )
    y = pd.Series([10, 12, 14, 16, 18, 20, 22, 24])

    model = trainer.train_xgboost(X, y)

    predictions = model.predict(X.iloc[:2])
    assert predictions.shape == (2,)
    assert np.isfinite(predictions).all()


def test_evaluate_model_returns_mae_and_mape():
    class FixedModel:
        def predict(self, _features):
            return np.array([11, 18])

    mae, mape = trainer.evaluate_model(FixedModel(), pd.DataFrame(), [10, 20])

    assert mae == pytest.approx(1.5)
    assert mape == pytest.approx(10)


def test_save_model_writes_model_and_metadata(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)

    trainer.save_model({}, ["price_lag_1"], "Rice", "District A")

    assert (tmp_path / "xgb_price_model.pkl").is_file()
    metadata = (tmp_path / "xgb_price_model_metadata.txt").read_text()
    assert "Crop: Rice" in metadata
    assert "District: District A" in metadata
