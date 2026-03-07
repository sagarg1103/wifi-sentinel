"""
Fake WiFi Detection System - Backend API
FastAPI server for WiFi scanning and ML-based detection.

Requirements:
    pip install fastapi uvicorn pywifi comtypes scikit-learn numpy

Run:
    uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from wifi_scanner import scan_wifi_networks
from ml_detector import predict_fake_wifi
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Fake WiFi Detection System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class WiFiNetwork(BaseModel):
    ssid: str
    bssid: str
    signal: int
    channel: int
    encryption: str
    frequency: Optional[str] = "2.4 GHz"


class PredictionRequest(BaseModel):
    networks: List[WiFiNetwork]


@app.get("/api/scan")
def scan_networks():
    """Scan nearby WiFi networks and return results."""
    try:
        networks = scan_wifi_networks()
        return {"status": "success", "networks": networks}
    except Exception as e:
        return {"status": "error", "message": str(e), "networks": []}


@app.post("/api/predict")
def predict(request: PredictionRequest):
    """Run ML prediction on provided networks."""
    try:
        results = []
        for net in request.networks:
            prediction = predict_fake_wifi(
                ssid=net.ssid,
                signal=net.signal,
                channel=net.channel,
                encryption=net.encryption,
                bssid=net.bssid,
            )
            results.append({**net.dict(), **prediction})
        return {"status": "success", "predictions": results}
    except Exception as e:
        return {"status": "error", "message": str(e)}


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "Fake WiFi Detection System"}
