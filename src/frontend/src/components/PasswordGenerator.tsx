import { Slider } from "@/components/ui/slider";
import {
  type GeneratorOptions,
  analyzePassword,
  generateMixed,
  generatePassphrase,
  getScoreColor,
} from "@/lib/passwordAnalysis";
import { Check, Clock, Copy, RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

function TogglePill({
  label,
  active,
  onClick,
  ocid,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  ocid: string;
}) {
  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={onClick}
      className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
      style={{
        background: active ? "#16C7D3" : "rgba(255,255,255,0.07)",
        color: active ? "#0B1220" : "#9AA7B5",
        border: active
          ? "1px solid #16C7D3"
          : "1px solid rgba(255,255,255,0.1)",
      }}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState<GeneratorOptions>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeSimilar: false,
    passphrase: false,
  });
  const [generated, setGenerated] = useState(() => generateMixed(16));
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [copiedHistory, setCopiedHistory] = useState<number | null>(null);

  const toggle = useCallback((key: keyof GeneratorOptions) => {
    setOpts((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const generate = useCallback(() => {
    const pwd = opts.passphrase
      ? generatePassphrase()
      : generateMixed(length, opts);
    setGenerated(pwd);
    setHistory((prev) => [pwd, ...prev].slice(0, 5));
  }, [length, opts]);

  const copyToClipboard = async (text: string, histIndex?: number) => {
    await navigator.clipboard.writeText(text);
    if (histIndex !== undefined) {
      setCopiedHistory(histIndex);
      setTimeout(() => setCopiedHistory(null), 1500);
    } else {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const analysis = analyzePassword(generated);
  const scoreColor = getScoreColor(analysis.score);

  return (
    <section id="generator" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2
            className="text-3xl font-bold text-center mb-3"
            style={{ color: "#EAF0F7" }}
          >
            Generate a Secure Password
          </h2>
          <p className="text-center mb-10" style={{ color: "#9AA7B5" }}>
            Customize your requirements and generate instantly
          </p>

          <div className="card-surface rounded-2xl p-8 space-y-7">
            {/* Length slider */}
            <AnimatePresence>
              {!opts.passphrase && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span
                      className="text-sm font-medium"
                      style={{ color: "#9AA7B5" }}
                    >
                      Password Length
                    </span>
                    <span
                      className="font-mono font-bold text-lg"
                      style={{ color: "#16C7D3" }}
                    >
                      {length}
                    </span>
                  </div>
                  <Slider
                    data-ocid="generator.length.input"
                    min={8}
                    max={64}
                    step={1}
                    value={[length]}
                    onValueChange={([v]) => setLength(v)}
                    className="w-full"
                  />
                  <div
                    className="flex justify-between text-xs mt-1"
                    style={{ color: "#7F8B9A" }}
                  >
                    <span>8</span>
                    <span>64</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Toggle pills */}
            <div>
              <div
                className="text-sm font-medium mb-3"
                style={{ color: "#9AA7B5" }}
              >
                Options
              </div>
              <div className="flex flex-wrap gap-2">
                <TogglePill
                  label="Uppercase"
                  active={!!opts.uppercase}
                  onClick={() => toggle("uppercase")}
                  ocid="generator.uppercase.toggle"
                />
                <TogglePill
                  label="Lowercase"
                  active={!!opts.lowercase}
                  onClick={() => toggle("lowercase")}
                  ocid="generator.lowercase.toggle"
                />
                <TogglePill
                  label="Numbers"
                  active={!!opts.numbers}
                  onClick={() => toggle("numbers")}
                  ocid="generator.numbers.toggle"
                />
                <TogglePill
                  label="Symbols"
                  active={!!opts.symbols}
                  onClick={() => toggle("symbols")}
                  ocid="generator.symbols.toggle"
                />
                <TogglePill
                  label="Exclude Similar"
                  active={!!opts.excludeSimilar}
                  onClick={() => toggle("excludeSimilar")}
                  ocid="generator.exclude_similar.toggle"
                />
                <TogglePill
                  label="Passphrase"
                  active={!!opts.passphrase}
                  onClick={() => toggle("passphrase")}
                  ocid="generator.passphrase.toggle"
                />
              </div>
            </div>

            {/* Generated output */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-sm font-medium"
                  style={{ color: "#9AA7B5" }}
                >
                  Generated Password
                </span>
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: scoreColor }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: scoreColor }}
                  >
                    {analysis.label} · {analysis.score}/100
                  </span>
                </div>
              </div>
              <div
                data-ocid="generator.panel"
                className="relative flex items-center bg-[#0F1B2A] rounded-xl border border-white/10 px-5 py-4"
              >
                <span
                  className="flex-1 font-mono text-base break-all pr-4"
                  style={{ color: "#EAF0F7", letterSpacing: "0.04em" }}
                >
                  {generated}
                </span>
                <button
                  type="button"
                  data-ocid="generator.copy.button"
                  onClick={() => copyToClipboard(generated)}
                  className="flex-shrink-0 p-2 rounded-lg transition-all duration-200"
                  style={{
                    background: copied
                      ? "rgba(34,197,94,0.15)"
                      : "rgba(22,199,211,0.15)",
                    color: copied ? "#22C55E" : "#16C7D3",
                  }}
                  aria-label="Copy password"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                data-ocid="generator.primary_button"
                onClick={generate}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-200 active:scale-95"
                style={{ background: "#16C7D3", color: "#0B1220" }}
              >
                <RefreshCw size={17} />
                Generate New
              </button>
              <button
                type="button"
                data-ocid="generator.secondary_button"
                onClick={() => copyToClipboard(generated)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-200 active:scale-95"
                style={{
                  background: "rgba(22,199,211,0.12)",
                  color: "#16C7D3",
                  border: "1px solid rgba(22,199,211,0.3)",
                }}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* History */}
            <AnimatePresence>
              {history.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={14} style={{ color: "#7F8B9A" }} />
                    <span
                      className="text-xs uppercase tracking-wider"
                      style={{ color: "#7F8B9A" }}
                    >
                      Recent
                    </span>
                  </div>
                  <div className="space-y-2">
                    {history.map((pwd, i) => (
                      <button
                        type="button"
                        key={pwd}
                        data-ocid={`generator.item.${i + 1}`}
                        className="flex w-full text-left items-center justify-between rounded-lg px-4 py-2.5 cursor-pointer transition-all"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.06)",
                        }}
                        onClick={() => copyToClipboard(pwd, i)}
                      >
                        <span
                          className="font-mono text-sm truncate flex-1 pr-3"
                          style={{ color: "#9AA7B5" }}
                        >
                          {pwd}
                        </span>
                        <span
                          className="text-xs flex-shrink-0"
                          style={{
                            color: copiedHistory === i ? "#22C55E" : "#7F8B9A",
                          }}
                        >
                          {copiedHistory === i ? "Copied!" : "Click to copy"}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
