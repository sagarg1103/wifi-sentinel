import { useMemo, useState } from "react";
import { generateSampleNetworks, analyzeNetwork } from "@/utils/detection";
import { AnalysisResult } from "@/types/wifi";
import { Search, Database, Download } from "lucide-react";

export default function AdminPage() {
  const results: AnalysisResult[] = useMemo(() => {
    const nets = generateSampleNetworks();
    return nets.map((n) => analyzeNetwork(n, nets));
  }, []);

  const [search, setSearch] = useState("");
  const [filterLevel, setFilterLevel] = useState<string>("all");

  const filtered = results.filter((r) => {
    const matchSearch =
      r.network.ssid.toLowerCase().includes(search.toLowerCase()) ||
      r.network.bssid.toLowerCase().includes(search.toLowerCase());
    const matchLevel = filterLevel === "all" || r.level === filterLevel;
    return matchSearch && matchLevel;
  });

  const levelBadge = (level: string) => {
    const styles = {
      safe: "bg-safe/10 text-safe border-safe/30",
      suspicious: "bg-suspicious/10 text-suspicious border-suspicious/30",
      dangerous: "bg-dangerous/10 text-dangerous border-dangerous/30",
    };
    return styles[level as keyof typeof styles] || "";
  };

  return (
    <div className="grid-bg min-h-screen px-4 py-10">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="mb-2 font-display text-2xl font-bold tracking-wider text-foreground sm:text-3xl">
              RESEARCH <span className="text-glow text-primary">DATABASE</span>
            </h1>
            <p className="font-mono text-xs text-muted-foreground">
              Network scan dataset for analysis and research
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 font-display text-[10px] font-bold tracking-wider text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground">
            <Download className="h-3.5 w-3.5" />
            EXPORT CSV
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              className="w-full rounded-lg border border-border bg-secondary py-2.5 pl-9 pr-3 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
              placeholder="Search SSID or BSSID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-1">
            {["all", "safe", "suspicious", "dangerous"].map((level) => (
              <button
                key={level}
                onClick={() => setFilterLevel(level)}
                className={`rounded-lg px-3 py-2 font-display text-[10px] font-bold tracking-wider transition-all ${
                  filterLevel === level
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {level.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {["SSID", "BSSID", "Signal", "Ch", "Encryption", "Freq", "Risk", "Status", "Vendor"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-display text-[10px] font-bold tracking-wider text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={i} className="border-b border-border/50 transition-colors hover:bg-secondary/50">
                  <td className="px-4 py-3 font-mono text-xs font-medium text-foreground">{r.network.ssid}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">{r.network.bssid}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.network.signalStrength} dBm</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.network.channel}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.network.encryption}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.network.frequency}</td>
                  <td className="px-4 py-3 font-mono text-xs font-bold text-primary">{r.riskScore}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full border px-2 py-0.5 font-display text-[10px] font-bold ${levelBadge(r.level)}`}>
                      {r.level.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.vendor}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center">
                    <Database className="mx-auto mb-2 h-6 w-6 text-muted-foreground/30" />
                    <p className="font-mono text-xs text-muted-foreground">No matching records found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
