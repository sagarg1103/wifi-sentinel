import { useMemo } from "react";
import { AnalysisResult } from "@/types/wifi";
import { generateSampleNetworks, analyzeNetwork } from "@/utils/detection";
import ResultCard from "@/components/ResultCard";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";

const COLORS = {
  safe: "hsl(145, 80%, 45%)",
  suspicious: "hsl(45, 100%, 55%)",
  dangerous: "hsl(0, 85%, 55%)",
};

export default function DashboardPage() {
  const results: AnalysisResult[] = useMemo(() => {
    const nets = generateSampleNetworks();
    return nets.map((n) => analyzeNetwork(n, nets));
  }, []);

  const levelCounts = useMemo(() => {
    const counts = { safe: 0, suspicious: 0, dangerous: 0 };
    results.forEach((r) => counts[r.level]++);
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [results]);

  const signalData = results.map((r) => ({
    name: r.network.ssid.slice(0, 12),
    signal: Math.abs(r.network.signalStrength),
    risk: r.riskScore,
  }));

  const encryptionData = useMemo(() => {
    const map: Record<string, number> = {};
    results.forEach((r) => {
      map[r.network.encryption] = (map[r.network.encryption] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [results]);

  return (
    <div className="grid-bg min-h-screen px-4 py-10">
      <div className="container mx-auto max-w-6xl">
        <h1 className="mb-2 font-display text-2xl font-bold tracking-wider text-foreground sm:text-3xl">
          THREAT <span className="text-glow text-primary">DASHBOARD</span>
        </h1>
        <p className="mb-8 font-mono text-xs text-muted-foreground">
          Overview of scanned network analysis results
        </p>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Total Scanned", value: results.length, color: "text-primary" },
            { label: "Safe", value: levelCounts.find((l) => l.name === "safe")?.value || 0, color: "text-safe" },
            { label: "Suspicious", value: levelCounts.find((l) => l.name === "suspicious")?.value || 0, color: "text-suspicious" },
            { label: "Dangerous", value: levelCounts.find((l) => l.name === "dangerous")?.value || 0, color: "text-dangerous" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
              <p className={`font-display text-2xl font-black ${s.color}`}>{s.value}</p>
              <p className="font-mono text-[10px] uppercase text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="mb-8 grid gap-5 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 font-display text-xs font-bold tracking-wider text-foreground">RISK DISTRIBUTION</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={levelCounts} dataKey="value" cx="50%" cy="50%" outerRadius={70} strokeWidth={0}>
                  {levelCounts.map((entry) => (
                    <Cell key={entry.name} fill={COLORS[entry.name as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: 8, fontFamily: "JetBrains Mono", fontSize: 11 }}
                  labelStyle={{ color: "hsl(210, 40%, 92%)" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 flex justify-center gap-4">
              {levelCounts.map((l) => (
                <div key={l.name} className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[l.name as keyof typeof COLORS] }} />
                  <span className="font-mono text-[10px] capitalize text-muted-foreground">{l.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 font-display text-xs font-bold tracking-wider text-foreground">SIGNAL vs RISK</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={signalData}>
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: "hsl(215, 15%, 55%)", fontFamily: "JetBrains Mono" }} />
                <YAxis tick={{ fontSize: 9, fill: "hsl(215, 15%, 55%)" }} />
                <Tooltip
                  contentStyle={{ background: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: 8, fontFamily: "JetBrains Mono", fontSize: 11 }}
                />
                <Bar dataKey="risk" fill="hsl(195, 100%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 font-display text-xs font-bold tracking-wider text-foreground">ENCRYPTION TYPES</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={encryptionData}>
                <PolarGrid stroke="hsl(220, 15%, 18%)" />
                <PolarAngleAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(215, 15%, 55%)", fontFamily: "JetBrains Mono" }} />
                <PolarRadiusAxis tick={{ fontSize: 9, fill: "hsl(215, 15%, 55%)" }} />
                <Radar dataKey="value" stroke="hsl(145, 80%, 45%)" fill="hsl(145, 80%, 45%)" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Result cards */}
        <h2 className="mb-4 font-display text-sm font-bold tracking-wider text-foreground">SCAN RESULTS</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((r, i) => (
            <ResultCard key={i} result={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
