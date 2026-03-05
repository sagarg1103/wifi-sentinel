import { AlertTriangle, Wifi, Eye, Shield, Radio, Server, ArrowRight } from "lucide-react";

const attacks = [
  {
    icon: Wifi,
    title: "Evil Twin Attack",
    desc: "The attacker creates a WiFi access point with the same SSID as a legitimate network. When users connect, all their traffic routes through the attacker's device.",
    steps: [
      "Attacker sets up a rogue AP with identical SSID",
      "Broadcasts stronger signal to override legitimate AP",
      "Victim's device auto-connects to stronger signal",
      "All traffic is now intercepted by the attacker",
    ],
  },
  {
    icon: Eye,
    title: "Man-in-the-Middle (MitM)",
    desc: "The attacker secretly relays and possibly alters communications between two parties who believe they are directly communicating with each other.",
    steps: [
      "Attacker positions between victim and router",
      "Intercepts and reads all unencrypted traffic",
      "Can modify data in transit (inject malware, alter pages)",
      "Victim sees no indication of compromise",
    ],
  },
  {
    icon: Radio,
    title: "Packet Sniffing",
    desc: "Using tools like Wireshark or tcpdump, attackers capture raw network packets to extract sensitive data like passwords, cookies, and personal information.",
    steps: [
      "Attacker joins the same open network",
      "Sets network adapter to promiscuous mode",
      "Captures all broadcast packets on the network",
      "Extracts credentials and session tokens",
    ],
  },
  {
    icon: Server,
    title: "Rogue DHCP Server",
    desc: "Attacker runs a fake DHCP server that assigns IP addresses with the attacker's machine as the gateway, routing all traffic through them.",
    steps: [
      "Attacker deploys rogue DHCP on the network",
      "Responds faster than legitimate DHCP server",
      "Assigns attacker-controlled DNS and gateway",
      "All DNS queries and traffic are intercepted",
    ],
  },
];

export default function AwarenessPage() {
  return (
    <div className="grid-bg min-h-screen px-4 py-10">
      <div className="container mx-auto max-w-4xl">
        <h1 className="mb-2 font-display text-2xl font-bold tracking-wider text-foreground sm:text-3xl">
          CYBER <span className="text-glow text-primary">AWARENESS</span>
        </h1>
        <p className="mb-10 font-mono text-xs text-muted-foreground">
          Understanding wireless network attack vectors
        </p>

        <div className="space-y-6">
          {attacks.map((attack) => (
            <div
              key={attack.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/20"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <attack.icon className="h-5 w-5 text-primary" />
                </div>
                <h2 className="font-display text-sm font-bold tracking-wider text-foreground">
                  {attack.title}
                </h2>
              </div>
              <p className="mb-5 font-mono text-xs leading-relaxed text-muted-foreground">
                {attack.desc}
              </p>

              <div className="rounded-lg border border-border bg-background/50 p-4">
                <p className="mb-3 font-display text-[10px] font-bold tracking-wider text-primary">
                  ATTACK FLOW
                </p>
                <div className="space-y-2">
                  {attack.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-[10px] font-bold text-primary">
                        {i + 1}
                      </span>
                      <p className="font-mono text-xs text-muted-foreground">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Protection Summary */}
        <div className="mt-10 rounded-xl border border-accent/20 bg-accent/5 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-accent" />
            <h2 className="font-display text-sm font-bold tracking-wider text-foreground">
              HOW TO PROTECT YOURSELF
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Always use a VPN on public networks",
              "Verify network names with staff",
              "Look for HTTPS and valid certificates",
              "Disable auto-connect on your device",
              "Use cellular data for sensitive tasks",
              "Keep your OS and apps updated",
            ].map((tip, i) => (
              <div key={i} className="flex items-center gap-2">
                <ArrowRight className="h-3 w-3 shrink-0 text-accent" />
                <p className="font-mono text-xs text-muted-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
