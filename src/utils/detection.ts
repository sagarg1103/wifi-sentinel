import { WiFiNetwork, AnalysisResult } from "@/types/wifi";

// Known vendor OUI prefixes (simplified)
const KNOWN_VENDORS: Record<string, string> = {
  "00:1A:2B": "Cisco",
  "00:14:22": "Dell",
  "00:1B:63": "Apple",
  "00:1E:58": "D-Link",
  "00:25:9C": "Cisco",
  "3C:5A:B4": "Google",
  "AC:84:C6": "TP-Link",
  "B0:BE:76": "TP-Link",
  "F8:1A:67": "TP-Link",
  "00:18:E7": "Netgear",
  "30:B5:C2": "TP-Link",
};

export function analyzeNetwork(network: WiFiNetwork, knownNetworks: WiFiNetwork[] = []): AnalysisResult {
  const reasons: string[] = [];
  let riskScore = 0;

  // Rule 1: Same SSID but different BSSID (Evil Twin indicator)
  const sameSSID = knownNetworks.filter(
    (n) => n.ssid === network.ssid && n.bssid !== network.bssid
  );
  if (sameSSID.length > 0) {
    riskScore += 40;
    reasons.push(`Multiple access points detected with same SSID "${network.ssid}" (${sameSSID.length + 1} instances) — possible Evil Twin attack`);
  }

  // Rule 2: Open or weak encryption
  if (network.encryption === "Open") {
    riskScore += 35;
    reasons.push("Network uses no encryption — all traffic is visible to attackers");
  } else if (network.encryption === "WEP") {
    riskScore += 25;
    reasons.push("Network uses WEP encryption which can be cracked in minutes");
  } else if (network.encryption === "WPA") {
    riskScore += 10;
    reasons.push("Network uses older WPA encryption — WPA2/WPA3 recommended");
  }

  // Rule 3: Unusually strong signal
  const rssi = network.signalStrength;
  if (rssi > -30) {
    riskScore += 20;
    reasons.push(`Unusually strong signal (${rssi} dBm) — may indicate a nearby rogue access point`);
  } else if (rssi > -40) {
    riskScore += 10;
    reasons.push(`Very strong signal (${rssi} dBm) — verify this is a legitimate access point`);
  }

  // Rule 4: MAC address vendor check
  const ouiPrefix = network.bssid.substring(0, 8).toUpperCase();
  const vendor = KNOWN_VENDORS[ouiPrefix];
  if (!vendor) {
    riskScore += 15;
    reasons.push(`MAC address vendor (${ouiPrefix}) not found in known vendor database — could be spoofed`);
  }

  // Rule 5: Channel anomaly (unusual channels)
  if (network.frequency === "2.4 GHz" && (network.channel < 1 || network.channel > 13)) {
    riskScore += 10;
    reasons.push(`Invalid channel ${network.channel} for 2.4 GHz band`);
  }
  if (network.frequency === "5 GHz" && network.channel < 36) {
    riskScore += 10;
    reasons.push(`Unusual channel ${network.channel} for 5 GHz band`);
  }

  // Determine security level
  let level: AnalysisResult["level"];
  if (riskScore >= 50) {
    level = "dangerous";
  } else if (riskScore >= 25) {
    level = "suspicious";
  } else {
    level = "safe";
  }

  // Cap risk score at 100
  riskScore = Math.min(riskScore, 100);

  if (reasons.length === 0) {
    reasons.push("No suspicious indicators detected — network appears legitimate");
  }

  return {
    network,
    riskScore,
    level,
    reasons,
    vendor: vendor || "Unknown",
    timestamp: new Date().toISOString(),
  };
}

// Generate sample networks for demo
export function generateSampleNetworks(): WiFiNetwork[] {
  return [
    { ssid: "Starbucks_WiFi", bssid: "AC:84:C6:12:34:56", signalStrength: -45, encryption: "WPA2", channel: 6, frequency: "2.4 GHz" },
    { ssid: "Starbucks_WiFi", bssid: "DE:AD:BE:EF:00:01", signalStrength: -25, encryption: "Open", channel: 6, frequency: "2.4 GHz" },
    { ssid: "Airport_Free_WiFi", bssid: "00:18:E7:AA:BB:CC", signalStrength: -55, encryption: "Open", channel: 1, frequency: "2.4 GHz" },
    { ssid: "HomeNetwork_5G", bssid: "F8:1A:67:11:22:33", signalStrength: -40, encryption: "WPA3", channel: 36, frequency: "5 GHz" },
    { ssid: "OFFICE-NET", bssid: "00:1A:2B:CC:DD:EE", signalStrength: -60, encryption: "WPA2", channel: 11, frequency: "2.4 GHz" },
    { ssid: "FreeWiFi_Public", bssid: "AA:BB:CC:DD:EE:FF", signalStrength: -20, encryption: "Open", channel: 3, frequency: "2.4 GHz" },
    { ssid: "Hotel_Guest", bssid: "30:B5:C2:44:55:66", signalStrength: -50, encryption: "WPA2", channel: 9, frequency: "2.4 GHz" },
    { ssid: "OFFICE-NET", bssid: "FF:EE:DD:CC:BB:AA", signalStrength: -30, encryption: "WPA", channel: 11, frequency: "2.4 GHz" },
  ];
}
