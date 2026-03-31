import { analyzePassword, getScoreColor } from "@/lib/passwordAnalysis";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import PasswordSuggestions from "./PasswordSuggestions";

const SEMICIRCLE_R = 70;
const SEMICIRCLE_CX = 100;
const SEMICIRCLE_CY = 100;
const CIRCUMFERENCE = Math.PI * SEMICIRCLE_R;

export default function PasswordEvaluator() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const analysis = useMemo(() => analyzePassword(password), [password]);

  const scoreColor = getScoreColor(analysis.score);
  const dashOffset = CIRCUMFERENCE - (analysis.score / 100) * CIRCUMFERENCE;

  return (
    <section id="analyzer" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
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
            Evaluate Your Password
          </h2>
          <p className="text-center mb-10" style={{ color: "#9AA7B5" }}>
            Real-time analysis powered by entropy calculation and pattern
            recognition
          </p>

          <div className="card-surface rounded-2xl p-8">
            {/* Password Input */}
            <div className="relative mb-8">
              <input
                data-ocid="evaluator.input"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password to analyze..."
                className="w-full bg-[#0F1B2A] border border-white/10 rounded-xl px-5 py-4 text-lg font-mono pr-14 outline-none transition-all duration-200 placeholder-[#4A5568]"
                style={{ color: "#EAF0F7", fontSize: "18px" }}
                aria-label="Password to evaluate"
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 transition-colors"
                style={{ color: "#9AA7B5" }}
                aria-label={show ? "Hide password" : "Show password"}
                data-ocid="evaluator.toggle"
              >
                {show ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Main analysis area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left: Gauge */}
              <div className="flex flex-col items-center">
                <div className="relative w-48 h-28">
                  <svg
                    viewBox="0 0 200 110"
                    className="w-full h-full"
                    role="img"
                    aria-label={`Password strength: ${analysis.score} out of 100`}
                  >
                    <title>Password strength gauge</title>
                    {/* Track */}
                    <path
                      d={`M ${SEMICIRCLE_CX - SEMICIRCLE_R} ${SEMICIRCLE_CY} A ${SEMICIRCLE_R} ${SEMICIRCLE_R} 0 0 1 ${SEMICIRCLE_CX + SEMICIRCLE_R} ${SEMICIRCLE_CY}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    {/* Score arc */}
                    <path
                      d={`M ${SEMICIRCLE_CX - SEMICIRCLE_R} ${SEMICIRCLE_CY} A ${SEMICIRCLE_R} ${SEMICIRCLE_R} 0 0 1 ${SEMICIRCLE_CX + SEMICIRCLE_R} ${SEMICIRCLE_CY}`}
                      fill="none"
                      stroke={scoreColor}
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray={CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      style={{
                        transition:
                          "stroke-dashoffset 0.6s ease, stroke 0.4s ease",
                      }}
                    />
                  </svg>
                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-1">
                    <span
                      className="text-4xl font-bold"
                      style={{
                        color: scoreColor,
                        transition: "color 0.4s ease",
                      }}
                    >
                      {analysis.score}
                    </span>
                    <span
                      className="text-sm font-semibold mt-0.5"
                      style={{
                        color: scoreColor,
                        transition: "color 0.4s ease",
                      }}
                    >
                      {password ? analysis.label : "—"}
                    </span>
                  </div>
                </div>

                {/* Entropy display */}
                <div className="mt-5 text-center">
                  <div
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{ color: "#7F8B9A" }}
                  >
                    Entropy
                  </div>
                  <div
                    className="text-2xl font-mono font-bold"
                    style={{ color: "#16C7D3" }}
                  >
                    {analysis.entropy > 0
                      ? `${Math.round(analysis.entropy)} bits`
                      : "—"}
                  </div>
                </div>

                {/* Detected patterns */}
                <AnimatePresence>
                  {analysis.patterns.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-5 w-full"
                    >
                      <div
                        className="text-xs uppercase tracking-wider mb-2"
                        style={{ color: "#7F8B9A" }}
                      >
                        Detected Issues
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {analysis.patterns.map((p) => (
                          <span
                            key={p}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
                            style={{
                              background: "rgba(239,68,68,0.15)",
                              color: "#EF4444",
                              border: "1px solid rgba(239,68,68,0.3)",
                            }}
                          >
                            <AlertTriangle size={11} />
                            {p}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Checklist */}
              <div>
                <div
                  className="text-sm font-semibold uppercase tracking-wider mb-4"
                  style={{ color: "#9AA7B5" }}
                >
                  Password Analysis
                </div>
                <div className="space-y-3">
                  {analysis.checks.map((check) => (
                    <div
                      key={check.id}
                      className="flex items-center gap-3"
                      data-ocid={`evaluator.${check.id}.row`}
                    >
                      {check.passed ? (
                        <CheckCircle2
                          size={18}
                          style={{ color: "#22C55E", flexShrink: 0 }}
                        />
                      ) : (
                        <XCircle
                          size={18}
                          style={{ color: "#EF4444", flexShrink: 0 }}
                        />
                      )}
                      <span
                        className="text-sm"
                        style={{ color: check.passed ? "#EAF0F7" : "#9AA7B5" }}
                      >
                        {check.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {analysis.feedback.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-6 space-y-2"
                    >
                      <div
                        className="text-xs uppercase tracking-wider mb-2"
                        style={{ color: "#7F8B9A" }}
                      >
                        Recommendations
                      </div>
                      {analysis.feedback.map((fb) => (
                        <p
                          key={fb}
                          className="text-sm"
                          style={{ color: "#9AA7B5" }}
                        >
                          • {fb}
                        </p>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Suggestions */}
        <AnimatePresence>
          {password.length >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              <PasswordSuggestions password={password} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
