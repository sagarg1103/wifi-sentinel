import { AnalysisResult } from "@/types/wifi";
import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";

const config = {
  safe: { icon: ShieldCheck, label: "SAFE", color: "text-safe", bg: "bg-safe/10", border: "border-safe/30", glow: "box-glow-green" },
  suspicious: { icon: ShieldAlert, label: "SUSPICIOUS", color: "text-suspicious", bg: "bg-suspicious/10", border: "border-suspicious/30", glow: "" },
  dangerous: { icon: ShieldX, label: "DANGEROUS", color: "text-dangerous", bg: "bg-dangerous/10", border: "border-dangerous/30", glow: "box-glow-red" },
};

export default function ResultCard({ result }: { result: AnalysisResult }) {
  const c = config[result.level];
  const Icon = c.icon;

  return (
    <div className={`rounded-xl border ${c.border} ${c.bg} ${c.glow} p-5 transition-all hover:scale-[1.01]`}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon className={`h-6 w-6 ${c.color}`} />
          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-foreground">
              {result.network.ssid}
            </h3>
            <p className="font-mono text-xs text-muted-foreground">{result.network.bssid}</p>
          </div>
        </div>
        <div className={`rounded-full border ${c.border} ${c.bg} px-3 py-1 font-display text-xs font-bold ${c.color}`}>
          {c.label}
        </div>
      </div>

      {/* Risk score bar */}
      <div className="mb-3">
        <div className="mb-1 flex justify-between font-mono text-xs">
          <span className="text-muted-foreground">Risk Score</span>
          <span className={c.color}>{result.riskScore}/100</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              result.level === "safe" ? "bg-safe" : result.level === "suspicious" ? "bg-suspicious" : "bg-dangerous"
            }`}
            style={{ width: `${result.riskScore}%` }}
          />
        </div>
      </div>

      {/* Details */}
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: "Encryption", value: result.network.encryption },
          { label: "Channel", value: result.network.channel },
          { label: "Signal", value: `${result.network.signalStrength} dBm` },
          { label: "Vendor", value: result.vendor },
        ].map((d) => (
          <div key={d.label} className="rounded-lg bg-background/50 p-2">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">{d.label}</p>
            <p className="font-mono text-xs font-medium text-foreground">{d.value}</p>
          </div>
        ))}
      </div>

      {/* Reasons */}
      <div className="space-y-1">
        {result.reasons.map((reason, i) => (
          <p key={i} className="font-mono text-xs leading-relaxed text-muted-foreground">
            <span className={`mr-1 ${c.color}`}>▸</span>
            {reason}
          </p>
        ))}
      </div>
    </div>
  );
}
