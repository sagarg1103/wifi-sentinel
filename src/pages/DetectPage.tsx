import { useState } from "react";
import { WiFiNetwork, AnalysisResult } from "@/types/wifi";
import { analyzeNetwork, generateSampleNetworks } from "@/utils/detection";
import { scanNearbyNetworks } from "@/utils/api";
import ResultCard from "@/components/ResultCard";
import { Wifi, Loader2, Zap, Radio } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ENCRYPTION_OPTIONS: WiFiNetwork["encryption"][] = ["Open", "WEP", "WPA", "WPA2", "WPA3"];
const FREQUENCY_OPTIONS: WiFiNetwork["frequency"][] = ["2.4 GHz", "5 GHz"];

export default function DetectPage() {
  const { toast } = useToast();
  const [form, setForm] = useState<WiFiNetwork>({
    ssid: "",
    bssid: "",
    signalStrength: -50,
    encryption: "WPA2",
    channel: 6,
    frequency: "2.4 GHz",
  });
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [scanning, setScanning] = useState(false);
  const [scanningReal, setScanningReal] = useState(false);

  const sampleNetworks = generateSampleNetworks();

  const handleAnalyze = () => {
    if (!form.ssid || !form.bssid) return;
    setScanning(true);
    setTimeout(() => {
      const result = analyzeNetwork(form, sampleNetworks);
      setResults((prev) => [result, ...prev]);
      setScanning(false);
    }, 1500);
  };

  const handleDemoScan = () => {
    setScanning(true);
    setTimeout(() => {
      const demoResults = sampleNetworks.map((n) =>
        analyzeNetwork(n, sampleNetworks)
      );
      setResults(demoResults);
      setScanning(false);
    }, 2000);
  };

  const handleRealScan = async () => {
    setScanningReal(true);
    try {
      const data = await scanNearbyNetworks();
      if (data.status === "success" && data.networks.length > 0) {
        const scannedNetworks: WiFiNetwork[] = data.networks.map((n: any) => ({
          ssid: n.ssid,
          bssid: n.bssid,
          signalStrength: n.signal,
          encryption: n.encryption,
          channel: n.channel,
          frequency: n.frequency || "2.4 GHz",
        }));
        const analysisResults = scannedNetworks.map((n) =>
          analyzeNetwork(n, scannedNetworks)
        );
        setResults(analysisResults);
        toast({ title: "Scan Complete", description: `Found ${scannedNetworks.length} networks` });
      } else {
        toast({ title: "Scan Failed", description: data.message || "No networks found", variant: "destructive" });
      }
    } catch {
      toast({
        title: "Backend Unavailable",
        description: "Python backend not running. Start it with: uvicorn main:app --reload",
        variant: "destructive",
      });
    } finally {
      setScanningReal(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-secondary px-3 py-2.5 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all";

  return (
    <div className="grid-bg min-h-screen px-4 py-10">
      <div className="container mx-auto max-w-5xl">
        <h1 className="mb-2 font-display text-2xl font-bold tracking-wider text-foreground sm:text-3xl">
          NETWORK <span className="text-glow text-primary">ANALYZER</span>
        </h1>
        <p className="mb-8 font-mono text-xs text-muted-foreground">
          Enter network details to detect potential threats
        </p>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Form */}
          <div className="rounded-xl border border-border bg-card p-6 box-glow">
            <div className="mb-5 flex items-center gap-2">
              <Wifi className="h-4 w-4 text-primary" />
              <span className="font-display text-xs font-bold tracking-wider text-foreground">
                NETWORK DETAILS
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase text-muted-foreground">SSID (Network Name)</label>
                <input
                  className={inputClass}
                  placeholder="e.g. Starbucks_WiFi"
                  value={form.ssid}
                  onChange={(e) => setForm({ ...form, ssid: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase text-muted-foreground">BSSID (MAC Address)</label>
                <input
                  className={inputClass}
                  placeholder="e.g. AC:84:C6:12:34:56"
                  value={form.bssid}
                  onChange={(e) => setForm({ ...form, bssid: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase text-muted-foreground">Signal (dBm)</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={form.signalStrength}
                    onChange={(e) => setForm({ ...form, signalStrength: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase text-muted-foreground">Channel</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={form.channel}
                    onChange={(e) => setForm({ ...form, channel: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase text-muted-foreground">Encryption</label>
                  <select
                    className={inputClass}
                    value={form.encryption}
                    onChange={(e) => setForm({ ...form, encryption: e.target.value as WiFiNetwork["encryption"] })}
                  >
                    {ENCRYPTION_OPTIONS.map((e) => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase text-muted-foreground">Frequency</label>
                  <select
                    className={inputClass}
                    value={form.frequency}
                    onChange={(e) => setForm({ ...form, frequency: e.target.value as WiFiNetwork["frequency"] })}
                  >
                    {FREQUENCY_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={scanning || !form.ssid || !form.bssid}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-display text-xs font-bold tracking-wider text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-40"
              >
                {scanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wifi className="h-4 w-4" />}
                {scanning ? "SCANNING..." : "ANALYZE NETWORK"}
              </button>

              <button
                onClick={handleRealScan}
                disabled={scanning || scanningReal}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-4 py-2.5 font-display text-[10px] font-bold tracking-wider text-accent transition-all hover:bg-accent/20 disabled:opacity-40"
              >
                {scanningReal ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Radio className="h-3.5 w-3.5" />}
                {scanningReal ? "SCANNING..." : "SCAN NEARBY WIFI"}
              </button>

              <button
                onClick={handleDemoScan}
                disabled={scanning || scanningReal}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2.5 font-display text-[10px] font-bold tracking-wider text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground disabled:opacity-40"
              >
                <Zap className="h-3.5 w-3.5" />
                RUN DEMO SCAN
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {(scanning || scanningReal) && (
              <div className="flex flex-col items-center justify-center rounded-xl border border-primary/20 bg-card p-10">
                <div className="relative mb-4 h-16 w-16">
                  <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
                  <div className="absolute inset-0 animate-radar rounded-full border-t-2 border-primary" />
                  <Wifi className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-primary" />
                </div>
                <p className="font-display text-xs tracking-wider text-primary animate-pulse-glow">
                  {scanningReal ? "SCANNING NEARBY NETWORKS..." : "ANALYZING NETWORK..."}
                </p>
              </div>
            )}

            {!scanning && !scanningReal && results.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-10 text-center">
                <Wifi className="mb-3 h-8 w-8 text-muted-foreground/30" />
                <p className="font-mono text-xs text-muted-foreground">
                  No scan results yet. Enter network details or run a demo scan.
                </p>
              </div>
            )}

            {!scanning && !scanningReal && results.map((r, i) => <ResultCard key={i} result={r} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
