import { Shield, Wifi, WifiOff, AlertTriangle, Lock, Eye, Radio, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="grid-bg relative min-h-screen">
      {/* Scan line effect */}
      <div className="scan-line pointer-events-none fixed inset-0 z-0 h-full" />

      {/* Hero */}
      <section className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
        <div className="relative mb-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5">
            <Shield className="h-12 w-12 text-primary" />
          </div>
          <div className="absolute -inset-2 animate-pulse-glow rounded-2xl border border-primary/10" />
        </div>

        <h1 className="mb-4 font-display text-3xl font-black tracking-wider text-foreground sm:text-5xl lg:text-6xl">
          FAKE WIFI<br />
          <span className="text-glow text-primary">DETECTION SYSTEM</span>
        </h1>
        <p className="mb-8 max-w-xl font-mono text-sm leading-relaxed text-muted-foreground sm:text-base">
          Detect Evil Twin attacks, rogue access points, and suspicious wireless
          networks before they compromise your data.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/detect"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-display text-xs font-bold tracking-wider text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
          >
            <Wifi className="h-4 w-4" />
            SCAN NETWORK
          </Link>
          <Link
            to="/awareness"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 font-display text-xs font-bold tracking-wider text-foreground transition-all hover:border-primary/30"
          >
            LEARN MORE
          </Link>
        </div>
      </section>

      {/* What is Fake WiFi */}
      <section className="relative z-10 px-4 pb-20">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center font-display text-xl font-bold tracking-wider text-foreground sm:text-2xl">
            UNDERSTANDING THE <span className="text-primary">THREAT</span>
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: WifiOff,
                title: "Fake WiFi (Evil Twin)",
                desc: "A rogue access point that mimics a legitimate network to intercept your traffic, steal credentials, and inject malware.",
              },
              {
                icon: Eye,
                title: "Man-in-the-Middle",
                desc: "Attackers position themselves between you and the real network, silently capturing every packet you send or receive.",
              },
              {
                icon: AlertTriangle,
                title: "Public WiFi Dangers",
                desc: "Open networks at cafés, airports, and hotels are prime targets. Anyone on the same network can potentially sniff your data.",
              },
              {
                icon: Radio,
                title: "Packet Sniffing",
                desc: "Tools like Wireshark allow attackers to capture unencrypted data including passwords, emails, and session tokens.",
              },
              {
                icon: Lock,
                title: "Credential Harvesting",
                desc: "Fake captive portals mimic login pages to steal your username and password before forwarding you to the real network.",
              },
              {
                icon: Zap,
                title: "Session Hijacking",
                desc: "Attackers steal your session cookies to take over authenticated sessions on banking, email, or social media sites.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.05)]"
              >
                <item.icon className="mb-3 h-6 w-6 text-primary transition-transform group-hover:scale-110" />
                <h3 className="mb-2 font-display text-xs font-bold tracking-wider text-foreground">
                  {item.title}
                </h3>
                <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Tips */}
      <section className="relative z-10 border-t border-border px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-center font-display text-xl font-bold tracking-wider text-foreground sm:text-2xl">
            STAY <span className="text-glow-green text-accent">PROTECTED</span>
          </h2>
          <div className="space-y-3">
            {[
              "Never connect to open WiFi networks without a VPN",
              "Verify the network name with venue staff before connecting",
              "Disable auto-connect and WiFi when not in use",
              "Use HTTPS-only mode in your browser",
              "Enable two-factor authentication on all accounts",
              "Avoid accessing banking or sensitive services on public WiFi",
              "Keep your device OS and security software up to date",
              "Use a DNS-over-HTTPS provider for encrypted DNS queries",
            ].map((tip, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-accent/30"
              >
                <span className="font-display text-xs font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-mono text-xs text-muted-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
