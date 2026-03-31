import {
  analyzePassword,
  generateSuggestions,
  getScoreColor,
} from "@/lib/passwordAnalysis";
import { Check, Copy, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Props {
  password: string;
}

export default function PasswordSuggestions({ password }: Props) {
  const [copied, setCopied] = useState<number | null>(null);

  const suggestions = generateSuggestions(password);

  const copyToClipboard = async (text: string, i: number) => {
    await navigator.clipboard.writeText(text);
    setCopied(i);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="card-surface rounded-2xl p-8">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles size={20} style={{ color: "#16C7D3" }} />
        <h3 className="text-xl font-semibold" style={{ color: "#EAF0F7" }}>
          Smart Suggestions
        </h3>
        <span className="text-sm ml-1" style={{ color: "#9AA7B5" }}>
          — based on your input style
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {suggestions.slice(0, 5).map((s, i) => {
          const scoreColor = getScoreColor(s.score);
          const { label } = analyzePassword(s.password);
          return (
            <motion.div
              key={s.strategy}
              data-ocid={`suggestions.item.${i + 1}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="group relative rounded-xl p-4 transition-all duration-200 cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              onClick={() => copyToClipboard(s.password, i)}
            >
              {/* Strategy badge */}
              <div
                className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium mb-3"
                style={{
                  background: "rgba(22,199,211,0.12)",
                  color: "#16C7D3",
                  border: "1px solid rgba(22,199,211,0.2)",
                }}
              >
                {s.strategy}
              </div>

              {/* Password */}
              <div
                className="font-mono text-sm break-all mb-3 leading-relaxed"
                style={{ color: "#EAF0F7", letterSpacing: "0.04em" }}
              >
                {s.password}
              </div>

              {/* Score */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: scoreColor }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: scoreColor }}
                  >
                    {label} · {s.score}
                  </span>
                </div>
                <button
                  type="button"
                  data-ocid={`suggestions.copy.button.${i + 1}`}
                  className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: "rgba(22,199,211,0.15)",
                    color: copied === i ? "#22C55E" : "#16C7D3",
                  }}
                  aria-label="Copy suggestion"
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(s.password, i);
                  }}
                >
                  {copied === i ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Copy indicator */}
              {copied === i && (
                <div
                  className="absolute inset-0 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(34,197,94,0.08)",
                    border: "1px solid rgba(34,197,94,0.3)",
                  }}
                >
                  <span
                    className="font-medium text-sm"
                    style={{ color: "#22C55E" }}
                  >
                    Copied!
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
