# Fake WiFi Detection System

A full-stack cybersecurity web application that detects potential Fake WiFi networks (Evil Twin Attacks) and warns users about suspicious wireless networks.

![Fake WiFi Detection System](public/favicon.png)

## Features

- **WiFi Network Analysis** — Enter network details (SSID, BSSID, signal, encryption, channel) and get instant threat assessment
- **Real WiFi Scanning** — Scan nearby networks using Python backend (pywifi/scapy)
- **Risk Scoring** — Automated 0–100 risk scoring with Safe/Suspicious/Dangerous levels
- **Threat Dashboard** — Visual analytics with charts showing risk distribution, signal vs. risk, and encryption types
- **Cyber Awareness** — Educational content on Evil Twin, MitM, Packet Sniffing, and Rogue DHCP attacks
- **Research Database** — Searchable/filterable table of all scanned networks
- **ML Detection** — Random Forest Classifier for predicting fake WiFi networks
- **Demo Mode** — Try the system without a backend using built-in sample data

## Tech Stack

### Frontend
- React + Vite
- TypeScript
- Tailwind CSS
- Recharts (data visualization)
- Lucide React (icons)

### Backend
- Python FastAPI
- pywifi (WiFi scanning)
- scikit-learn (ML detection)
- NumPy

## Installation

### Frontend

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend runs at `http://localhost:5173`

### Backend (Python)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload --port 8000
```

The backend API runs at `http://localhost:8000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/scan` | Scan nearby WiFi networks |
| POST | `/api/predict` | ML prediction on network data |
| GET | `/api/health` | Health check |

## Detection Rules

| Rule | Description | Risk Points |
|------|-------------|-------------|
| Evil Twin | Same SSID, different BSSID | +40 |
| Open Network | No encryption | +35 |
| WEP Encryption | Easily cracked | +25 |
| Strong Signal | RSSI > -30 dBm (rogue AP indicator) | +20 |
| Unknown Vendor | MAC OUI not in database | +15 |
| Invalid Channel | Out-of-band channel numbers | +10 |

## Risk Levels

- 🟢 **Safe** (0–24) — No suspicious indicators
- 🟡 **Suspicious** (25–49) — Some anomalies detected
- 🔴 **Dangerous** (50–100) — High probability of fake WiFi

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with default settings

### Backend

Run the Python backend on any server with Python 3.8+:

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

Update `src/utils/api.ts` with your backend URL for production.

## Project Structure

```
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/            # Page components (Home, Detect, Dashboard, etc.)
│   ├── utils/            # Detection logic & API client
│   ├── types/            # TypeScript type definitions
│   └── hooks/            # Custom React hooks
├── backend/
│   ├── main.py           # FastAPI server
│   ├── wifi_scanner.py   # WiFi scanning module
│   ├── ml_detector.py    # ML-based detection
│   └── requirements.txt  # Python dependencies
└── public/               # Static assets
```

## License

MIT
