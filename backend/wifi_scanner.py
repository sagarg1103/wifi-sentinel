"""
WiFi Scanner Module
Scans nearby WiFi networks using pywifi or falls back to mock data.

Requirements:
    pip install pywifi comtypes  (Windows)
    pip install pywifi           (Linux)
"""

import platform


def scan_wifi_networks() -> list:
    """
    Scan nearby WiFi networks.
    Attempts to use pywifi; falls back to subprocess on Linux; returns mock data on failure.
    """
    try:
        return _scan_with_pywifi()
    except Exception:
        pass

    if platform.system() == "Linux":
        try:
            return _scan_linux()
        except Exception:
            pass

    # Fallback: return mock data for demo
    return _mock_networks()


def _scan_with_pywifi() -> list:
    """Scan using pywifi library."""
    import pywifi
    from pywifi import const

    wifi = pywifi.PyWiFi()
    iface = wifi.interfaces()[0]
    iface.scan()

    import time
    time.sleep(3)

    results = iface.scan_results()
    networks = []

    encryption_map = {
        const.AKM_TYPE_NONE: "Open",
        const.AKM_TYPE_WPA: "WPA",
        const.AKM_TYPE_WPAPSK: "WPA",
        const.AKM_TYPE_WPA2: "WPA2",
        const.AKM_TYPE_WPA2PSK: "WPA2",
    }

    for net in results:
        enc = "Unknown"
        if net.akm:
            enc = encryption_map.get(net.akm[0], "WPA2")

        freq = "5 GHz" if net.freq > 5000 else "2.4 GHz"
        channel = _freq_to_channel(net.freq)

        networks.append({
            "ssid": net.ssid or "(Hidden)",
            "bssid": net.bssid,
            "signal": net.signal,
            "channel": channel,
            "encryption": enc,
            "frequency": freq,
        })

    return networks


def _scan_linux() -> list:
    """Scan using iwlist on Linux."""
    import subprocess
    import re

    output = subprocess.check_output(
        ["sudo", "iwlist", "wlan0", "scan"], text=True
    )

    networks = []
    cells = output.split("Cell ")

    for cell in cells[1:]:
        ssid_match = re.search(r'ESSID:"(.+?)"', cell)
        bssid_match = re.search(r"Address: (.+)", cell)
        signal_match = re.search(r"Signal level=(-?\d+)", cell)
        channel_match = re.search(r"Channel:(\d+)", cell)
        enc_match = re.search(r"Encryption key:(on|off)", cell)

        ssid = ssid_match.group(1) if ssid_match else "(Hidden)"
        bssid = bssid_match.group(1).strip() if bssid_match else "00:00:00:00:00:00"
        signal = int(signal_match.group(1)) if signal_match else -80
        channel = int(channel_match.group(1)) if channel_match else 0
        encryption = "Open" if enc_match and enc_match.group(1) == "off" else "WPA2"

        networks.append({
            "ssid": ssid,
            "bssid": bssid,
            "signal": signal,
            "channel": channel,
            "encryption": encryption,
            "frequency": "5 GHz" if channel >= 36 else "2.4 GHz",
        })

    return networks


def _freq_to_channel(freq_mhz: int) -> int:
    """Convert frequency in MHz to WiFi channel number."""
    if 2412 <= freq_mhz <= 2484:
        return (freq_mhz - 2407) // 5
    elif 5170 <= freq_mhz <= 5825:
        return (freq_mhz - 5000) // 5
    return 0


def _mock_networks() -> list:
    """Return mock networks for demo/testing."""
    return [
        {"ssid": "Cafe_WiFi", "bssid": "AC:84:C6:12:34:56", "signal": -45, "channel": 6, "encryption": "WPA2", "frequency": "2.4 GHz"},
        {"ssid": "Cafe_WiFi", "bssid": "DE:AD:BE:EF:00:01", "signal": -25, "encryption": "Open", "channel": 6, "frequency": "2.4 GHz"},
        {"ssid": "Airport_Free", "bssid": "00:18:E7:AA:BB:CC", "signal": -55, "encryption": "Open", "channel": 1, "frequency": "2.4 GHz"},
        {"ssid": "HomeNet_5G", "bssid": "F8:1A:67:11:22:33", "signal": -40, "encryption": "WPA3", "channel": 36, "frequency": "5 GHz"},
        {"ssid": "OFFICE-NET", "bssid": "00:1A:2B:CC:DD:EE", "signal": -60, "encryption": "WPA2", "channel": 11, "frequency": "2.4 GHz"},
        {"ssid": "FreeWiFi", "bssid": "AA:BB:CC:DD:EE:FF", "signal": -20, "encryption": "Open", "channel": 3, "frequency": "2.4 GHz"},
    ]
