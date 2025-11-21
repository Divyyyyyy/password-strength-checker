import { useEffect, useMemo, useState } from "react";
import HeroHeader from "./sections/HeroHeader.jsx";
import StrengthGauge from "./components/StrengthGauge.jsx";
import StatCard from "./components/StatCard.jsx";
import AttackCard from "./components/AttackCard.jsx";
import BestPracticeGrid from "./components/BestPracticeGrid.jsx";
import ChipList from "./components/ChipList.jsx";
import SimulationConsole from "./components/SimulationConsole.jsx";

const defaultAnalysis = {
  score: 0,
  entropy: 0,
  warnings: [],
  recommendations: ["Start typing to receive tailored coaching."],
  crackTimes: { offline: "–", online: "–" },
  risks: [],
};

export default function App() {
  const [password, setPassword] = useState("");
  const [analysis, setAnalysis] = useState(defaultAnalysis);
  const [attacks, setAttacks] = useState([]);
  const [simulationText, setSimulationText] = useState(
    "Select an attack card to simulate how it unfolds."
  );
  const [apiStatus, setApiStatus] = useState({ loading: false, error: "" });

  useEffect(() => {
    fetch("/api/attacks")
      .then((res) => res.json())
      .then((data) => setAttacks(data))
      .catch(() => {
        setAttacks([]);
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    if (!password) {
      setAnalysis(defaultAnalysis);
      return () => controller.abort();
    }
    setApiStatus((prev) => ({ ...prev, loading: true, error: "" }));
    const timeout = setTimeout(() => {
      fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        signal: controller.signal,
      })
        .then((res) => {
          if (!res.ok) throw new Error("API error");
          return res.json();
        })
        .then((data) => {
          setAnalysis(data);
          setApiStatus({ loading: false, error: "" });
        })
        .catch((err) => {
          if (err.name === "AbortError") return;
          setApiStatus({
            loading: false,
            error: "API offline. Start backend with `npm run dev`.",
          });
        });
    }, 250);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [password]);

  const checklist = useMemo(
    () => [
      { label: "At least 12 characters", pass: password.length >= 12 },
      { label: "16+ elite characters", pass: password.length >= 16 },
      {
        label: "Upper & lower case mix",
        pass: /[a-z]/.test(password) && /[A-Z]/.test(password),
      },
      { label: "Digits included", pass: /\d/.test(password) },
      { label: "Symbols or spaces", pass: /[^A-Za-z0-9]/.test(password) },
      { label: "No obvious words", pass: !(password || "").toLowerCase().includes("password") },
    ],
    [password]
  );

  const handleSimulate = (attack) => {
    const dynamicLines = [
      `⚔️  ${attack.name.toUpperCase()} INITIATED`,
      `Speed: ${attack.speed}`,
      `Password score: ${analysis.score}% | Entropy: ${analysis.entropy} bits`,
    ];
    switch (attack.id) {
      case "bruteForce":
        dynamicLines.push(
          `GPU swarm estimates ${analysis.crackTimes.offline} to brute force current password.`
        );
        break;
      case "dictionary":
        dynamicLines.push(
          analysis.warnings.find((w) => w.includes("pattern"))
            ? "Dictionary instantly matches leaked pattern."
            : "Unique structure slows dictionary attacks to a crawl."
        );
        break;
      case "credentialStuffing":
        dynamicLines.push("Bots replay credentials across cloud portals. Unique passphrases win.");
        break;
      case "rainbow":
        dynamicLines.push("Unsalted legacy hashes would fall instantly to rainbow lookups.");
        break;
      case "phishing":
        dynamicLines.push("Social engineering remains the fastest win—train users + enforce MFA.");
        break;
      default:
        dynamicLines.push("Physical observation threat. Shield screens & use passkeys.");
    }
    dynamicLines.push(`Mitigation: ${attack.mitigation}`);
    setSimulationText(dynamicLines.join("\n"));
  };

  return (
    <div className="min-h-screen bg-[#030410] text-white px-4 py-8 md:px-10 font-body bg-[radial-gradient(circle_at_top,_rgba(98,164,255,0.15),_transparent_55%)]">
      <div className="max-w-6xl mx-auto space-y-8">
        <HeroHeader />

        <section className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                  Analyzer
                </p>
                <h2 className="text-2xl font-display font-semibold">
                  Password Intelligence Console
                </h2>
              </div>
              <span className="text-sm text-slate-300">
                {apiStatus.loading ? "Crunching..." : "Live"} • Node API
              </span>
            </div>

            <label className="block">
              <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
                Enter password / passphrase
              </span>
              <div className="mt-2 flex items-center gap-3 rounded-3xl border border-white/10 bg-black/40 px-5 py-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Type a daring passphrase..."
                  className="bg-transparent text-white flex-1 text-lg outline-none placeholder:text-slate-500"
                />
                <span className="text-sm text-slate-400">{password.length} chars</span>
              </div>
            </label>
            {apiStatus.error && (
              <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-400/30 rounded-2xl px-4 py-2">
                {apiStatus.error}
              </p>
            )}

            <StrengthGauge score={analysis.score} />

            <div className="grid sm:grid-cols-3 gap-4">
              <StatCard label="Entropy" value={`${analysis.entropy} bits`} hint="Higher = safer" />
              <StatCard label="Offline crack" value={analysis.crackTimes.offline} hint="@10T/s" />
              <StatCard label="Online crack" value={analysis.crackTimes.online} hint="@100/s" />
            </div>

            <div>
              <p className="text-sm font-semibold text-white mb-2">Warnings</p>
              <ChipList items={analysis.warnings} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white mb-2">Recommendations</p>
              <ChipList items={analysis.recommendations} variant="muted" />
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Resilience</p>
              <h3 className="text-2xl font-display font-semibold">
                Best-practice checklist
              </h3>
            </div>
            <BestPracticeGrid checklist={checklist} />

            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Risk surface</p>
              <div className="space-y-3">
                {(analysis.risks ?? []).map((risk) => (
                  <div
                    key={risk.id}
                    className="rounded-2xl border border-white/5 bg-white/5 p-4 flex justify-between items-start"
                  >
                    <div>
                      <p className="font-semibold">{risk.label}</p>
                      <p className="text-sm text-slate-300">{risk.note}</p>
                    </div>
                    <span
                      className={`text-xs px-3 py-1 rounded-full ${
                        risk.level === "high"
                          ? "bg-rose-500/20 text-rose-200"
                          : risk.level === "medium"
                          ? "bg-amber-400/20 text-amber-200"
                          : "bg-emerald-400/20 text-emerald-200"
                      }`}
                    >
                      {risk.level} risk
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 space-y-6 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Lab arena</p>
              <h3 className="text-3xl font-display font-semibold">
                Offensive simulations &mdash; Divya Raj Singh Special Ops
              </h3>
            </div>
            <div className="text-sm text-slate-300">
              {attacks.length ? `${attacks.length} attack vectors loaded` : "Loading attack intel"}
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {attacks.map((attack) => (
              <AttackCard key={attack.id} attack={attack} onSimulate={handleSimulate} />
            ))}
          </div>

          <SimulationConsole text={simulationText} />
        </section>

        <footer className="text-center text-slate-400 text-sm pb-6">
          Built with ❤️ by Divya Raj Singh&apos;s cyber security lab · React + Node.js stack.
        </footer>
      </div>
    </div>
  );
}

