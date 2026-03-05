export interface WiFiNetwork {
  ssid: string;
  bssid: string;
  signalStrength: number;
  encryption: "Open" | "WEP" | "WPA" | "WPA2" | "WPA3";
  channel: number;
  frequency: "2.4 GHz" | "5 GHz";
}

export interface AnalysisResult {
  network: WiFiNetwork;
  riskScore: number;
  level: "safe" | "suspicious" | "dangerous";
  reasons: string[];
  vendor: string;
  timestamp: string;
}
