"""
ML-based Fake WiFi Detector
Uses a Random Forest Classifier to predict whether a WiFi network is fake.

Requirements:
    pip install scikit-learn numpy
"""

import numpy as np
from sklearn.ensemble import RandomForestClassifier

# Encryption type encoding
ENCRYPTION_MAP = {"Open": 0, "WEP": 1, "WPA": 2, "WPA2": 3, "WPA3": 4}


def _build_model() -> RandomForestClassifier:
    """
    Build and train a Random Forest model on synthetic labeled data.
    In production, replace with a real trained model loaded from disk.
    """
    # Synthetic training data: [signal, channel, encryption_code, bssid_prefix_hash]
    # Label: 0 = Safe, 1 = Fake
    X_train = np.array([
        # Safe networks (legitimate)
        [-60, 6, 3, 1001],
        [-55, 11, 3, 1002],
        [-70, 1, 4, 1003],
        [-65, 36, 3, 1004],
        [-50, 6, 3, 1005],
        [-45, 9, 3, 1006],
        [-80, 11, 4, 1007],
        [-75, 1, 3, 1008],
        [-68, 44, 3, 1009],
        [-72, 6, 3, 1010],
        # Fake networks
        [-20, 6, 0, 9001],  # Very strong + open
        [-15, 6, 0, 9002],  # Extremely strong + open
        [-25, 11, 1, 9003],  # Strong + WEP
        [-30, 6, 0, 9004],  # Strong + open
        [-18, 1, 0, 9005],  # Very strong + open
        [-22, 3, 0, 9006],
        [-28, 6, 1, 9007],  # Strong + WEP
        [-10, 6, 0, 9008],  # Suspiciously strong
        [-35, 11, 0, 9009],
        [-20, 1, 0, 9010],
    ])

    y_train = np.array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                         1, 1, 1, 1, 1, 1, 1, 1, 1, 1])

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    return model


# Global model instance
_model = _build_model()


def predict_fake_wifi(
    ssid: str,
    signal: int,
    channel: int,
    encryption: str,
    bssid: str,
) -> dict:
    """
    Predict whether a WiFi network is fake.

    Returns:
        dict with 'prediction' (0=Safe, 1=Fake) and 'confidence' (0-1)
    """
    enc_code = ENCRYPTION_MAP.get(encryption, 2)
    bssid_hash = hash(bssid[:8]) % 10000

    features = np.array([[signal, channel, enc_code, bssid_hash]])
    prediction = int(_model.predict(features)[0])
    probabilities = _model.predict_proba(features)[0]
    confidence = float(max(probabilities))

    return {
        "prediction": prediction,
        "label": "Fake WiFi" if prediction == 1 else "Safe",
        "confidence": round(confidence, 3),
    }


if __name__ == "__main__":
    # Quick test
    test_cases = [
        ("Home_WiFi", -65, 6, "WPA2", "AC:84:C6:12:34:56"),
        ("Free_WiFi", -20, 6, "Open", "DE:AD:BE:EF:00:01"),
        ("Office", -55, 11, "WPA3", "00:1A:2B:CC:DD:EE"),
    ]
    for ssid, sig, ch, enc, mac in test_cases:
        result = predict_fake_wifi(ssid, sig, ch, enc, mac)
        print(f"{ssid}: {result}")
