from fastapi import FastAPI
import pandas as pd
import joblib
from pydantic import BaseModel
from datetime import datetime, timedelta

# Load trained model
model = joblib.load("xgb_price_model.pkl")

# Load historical price data
CSV_PATH = "Price_Agriculture_commodities_Week.csv"
df = pd.read_csv(CSV_PATH)
df["Arrival_Date"] = pd.to_datetime(df["Arrival_Date"], dayfirst=True, errors="coerce")
df = df.dropna(subset=["Arrival_Date", "Modal Price"]).sort_values("Arrival_Date")

app = FastAPI()

class PredictRequest(BaseModel):
    crop: str
    district: str


@app.post("/predict-current")
def predict_current(req: PredictRequest):
    # 1️⃣ Filter recent data for crop + district
    df_sub = df[(df["Commodity"] == req.crop) & (df["District"] == req.district)]

    if df_sub.empty:
        return {"error": "No data available for that crop and district"}

    # 2️⃣ Aggregate to daily modal price
    daily = (
        df_sub.groupby("Arrival_Date")["Modal Price"].mean()
        .reset_index()
        .rename(columns={"Modal Price": "price"})
        .sort_values("Arrival_Date")
    )

    if len(daily) < 2:
        return {"error": "Not enough history to predict"}

    # 3️⃣ Take last available day to build features
    last = daily.iloc[-1]
    last_date = last["Arrival_Date"]

    X_features = pd.DataFrame([{
        "price_lag_1": last["price"],
        "month": (last_date + timedelta(days=1)).month,
        "day_of_week": (last_date + timedelta(days=1)).dayofweek
    }])

    # 4️⃣ Predict price
    predicted_price = float(model.predict(X_features)[0])

    # 5️⃣ Confidence range (simple ±8%)
    lower = round(predicted_price * 0.92, 2)
    upper = round(predicted_price * 1.08, 2)

    return {
        "predictedPrice": round(predicted_price, 2),
        "lower": lower,
        "upper": upper,
        "crop": req.crop,
        "district": req.district,
        "nextDate": str(last_date.date() + timedelta(days=1)),
    }
