"""
Train an XGBoost model to predict current market price for one crop + one district
using the file: Price_Agriculture_commodities_Week.csv

Steps:
1. Load CSV
2. Convert dates and clean data
3. Filter by chosen crop and district
4. Aggregate to daily price (Modal Price)
5. Create lag and moving-average features
6. Train XGBoost model
7. Evaluate on test set
8. Save model to xgb_price_model.pkl
"""

import pandas as pd
import numpy as np
from xgboost import XGBRegressor
from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error
import joblib
import os

# ============= CONFIG - CHANGE THESE ==================

CSV_PATH = "Price_Agriculture_commodities_Week.csv"

# 👉 After first run, check console and then set these
CROP = "Paddy(Dhan)(Common)"    # Example: "Tomato", "Potato", etc.
DISTRICT = "Nalgonda"           # Example: some district present in your file

# ======================================================


def load_and_clean(csv_path: str) -> pd.DataFrame:
    """Load the CSV and do basic cleaning."""
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"CSV file not found at: {csv_path}")

    df = pd.read_csv(csv_path)

    print("🔹 Columns in CSV:", df.columns.tolist())

    # Convert Arrival_Date to datetime (dayfirst because format is like 27-07-2023)
    df["Arrival_Date"] = pd.to_datetime(df["Arrival_Date"], dayfirst=True, errors="coerce")

    # Drop rows where date or Modal Price is missing
    df = df.dropna(subset=["Arrival_Date", "Modal Price"])

    # Sort by date
    df = df.sort_values("Arrival_Date").reset_index(drop=True)

    return df


def explore_unique_values(df: pd.DataFrame):
    """Print unique commodities and districts to help user choose."""
    print("\n📌 Some available commodities:")
    print(df["Commodity"].dropna().unique()[:30])  # first 30

    print("\n📌 Some available districts:")
    print(df["District"].dropna().unique()[:30])  # first 30

    print("\n👉 Make sure CROP and DISTRICT in the script match one of these.")


def filter_crop_district(df: pd.DataFrame, crop: str, district: str) -> pd.DataFrame:
    """Filter data for one crop and one district."""
    df_sub = df[(df["Commodity"] == crop) & (df["District"] == district)].copy()

    if df_sub.empty:
        raise ValueError(
            f"No rows found for Commodity='{crop}' and District='{district}'. "
            f"Change CROP and DISTRICT at the top of the script."
        )

    print(f"\n✅ Found {len(df_sub)} rows for crop='{crop}', district='{district}'")
    return df_sub


def aggregate_daily_price(df_sub: pd.DataFrame) -> pd.DataFrame:
    """
    Aggregate to one price per day per crop+district:
    We use average of 'Modal Price' if multiple markets exist.
    """
    daily = (
        df_sub.groupby("Arrival_Date")["Modal Price"]
        .mean()
        .reset_index()
        .rename(columns={"Modal Price": "price"})
        .sort_values("Arrival_Date")
        .reset_index(drop=True)
    )

    print(f"📆 Daily rows after aggregation: {len(daily)}")
    return daily


def create_features(daily: pd.DataFrame) -> pd.DataFrame:
    """Create lag, moving average, and time-based features."""
    df_feat = daily.copy()

    # Lag features: price from previous days
    df_feat["price_lag_1"] = df_feat["price"].shift(1)

    # Time features
    df_feat["month"] = df_feat["Arrival_Date"].dt.month
    df_feat["day_of_week"] = df_feat["Arrival_Date"].dt.dayofweek

    # Drop initial rows with NaN due to shifting/rolling
    before = len(df_feat)
    df_feat = df_feat.dropna().reset_index(drop=True)
    after = len(df_feat)

    print(f"🧹 Dropped {before - after} rows due to NaN from lags/rolling. Final rows: {after}")
    return df_feat


def train_test_split_time(df_feat: pd.DataFrame):
    """Split data into train and test sets by time (no shuffling)."""
    FEATURE_COLS = [
        "price_lag_1",
        "month",
        "day_of_week",
    ]

    X = df_feat[FEATURE_COLS]
    y = df_feat["price"]

    if len(df_feat) < 4:
        raise ValueError(
            f"Not enough data ({len(df_feat)} rows after feature engineering). "
            "You may need a crop/district with more history."
        )

    split_index = int(len(df_feat) * 0.8)
    if split_index == 0 or split_index == len(df_feat):
        raise ValueError("Train-test split failed. Not enough data for proper split.")

    X_train, X_test = X.iloc[:split_index], X.iloc[split_index:]
    y_train, y_test = y.iloc[:split_index], y.iloc[split_index:]

    print(f"🧪 Train size: {len(X_train)}, Test size: {len(X_test)}")
    return X_train, X_test, y_train, y_test, FEATURE_COLS


def train_xgboost(X_train, y_train) -> XGBRegressor:
    """Train the XGBoost regression model."""
    model = XGBRegressor(
        n_estimators=200,
        learning_rate=0.05,
        max_depth=5,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42,
        objective="reg:squarederror",
    )

    print("\n🚀 Training XGBoost model...")
    model.fit(X_train, y_train)
    print("✅ Training complete.")

    return model


def evaluate_model(model: XGBRegressor, X_test, y_test):
    """Evaluate the model and print MAE and MAPE."""
    y_pred = model.predict(X_test)

    mae = mean_absolute_error(y_test, y_pred)
    mape = mean_absolute_percentage_error(y_test, y_pred) * 100

    print("\n📊 Evaluation Results:")
    print(f"  MAE  (Mean Absolute Error):       {mae:.2f}")
    print(f"  MAPE (Mean Absolute % Error):     {mape:.2f}%")

    return mae, mape


def save_model(model: XGBRegressor, feature_cols, crop: str, district: str):
    """Save the model and metadata to disk."""
    model_filename = "xgb_price_model.pkl"
    metadata_filename = "xgb_price_model_metadata.txt"

    joblib.dump(model, model_filename)

    with open(metadata_filename, "w") as f:
        f.write(f"Crop: {crop}\n")
        f.write(f"District: {district}\n")
        f.write(f"Features: {feature_cols}\n")

    print(f"\n💾 Model saved to: {model_filename}")
    print(f"📝 Metadata saved to: {metadata_filename}")


def main():
    print("=== Training XGBoost Price Model ===")

    # 1. Load and clean data
    df = load_and_clean(CSV_PATH)

    # 2. Show unique commodities/districts (first run: check this output)
    explore_unique_values(df)

    # 3. Filter for chosen crop and district
    df_sub = filter_crop_district(df, CROP, DISTRICT)

    # 4. Aggregate to daily modal price
    daily = aggregate_daily_price(df_sub)

    # 5. Feature engineering
    df_feat = create_features(daily)

    # 6. Train-test split
    X_train, X_test, y_train, y_test, feature_cols = train_test_split_time(df_feat)

    # 7. Train model
    model = train_xgboost(X_train, y_train)

    # 8. Evaluate
    evaluate_model(model, X_test, y_test)

    # 9. Save model
    save_model(model, feature_cols, CROP, DISTRICT)

    print("\n🎉 Done! You now have a trained model file: xgb_price_model.pkl")


if __name__ == "__main__":
    main()
