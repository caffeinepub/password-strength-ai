import { Toaster } from "@/components/ui/sonner";
import { Eye, Lightbulb, Menu, Shield, X, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import PasswordEvaluator from "./components/PasswordEvaluator";
import PasswordGenerator from "./components/PasswordGenerator";

const NAV_LINKS = [
  { label: "Analyzer", href: "#analyzer" },
  { label: "Generator", href: "#generator" },
  { label: "Tips", href: "#tips" },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Real-Time Analysis",
    description:
      "Instant entropy calculation and heuristic scoring as you type, with no data ever leaving your device.",
  },
  {
    icon: Eye,
    title: "Pattern Detection",
    description:
      "Identifies keyboard patterns, sequential characters, common passwords, and repeated sequences.",
  },
  {
    icon: Lightbulb,
    title: "Smart Suggestions",
    description:
      "Generates improved alternatives based on your input style — from leet transforms to secure passphrases.",
  },
];

const TIPS = [
  {
    title: "Use a passphrase",
    description:
      "Four random words joined by symbols (e.g., Orbit-Glacier-Quartz-91) are easier to remember and harder to crack than a complex short password.",
  },
  {
    title: "Never reuse passwords",
    description:
      "Each account should have a unique password. Use a password manager to store them securely — you only need to remember one master password.",
  },
  {
    title: "Aim for 16+ characters",
    description:
      "Longer passwords dramatically increase entropy. A 16-character password has exponentially more combinations than an 8-character one.",
  },
  {
    title: "Avoid personal information",
    description:
      "Birthdays, names, and pet names are easily guessed. Attackers use social engineering and public data to target personal passwords.",
  },
  {
    title: "Enable two-factor authentication",
    description:
      "Even a perfect password benefits from 2FA. It adds a second layer that protects you even if your password is somehow compromised.",
  },
  {
    title: "Check for breaches",
    description:
      "Regularly verify if your email or passwords have appeared in data breaches using services like HaveIBeenPwned.",
  },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(160deg, #0B1220 0%, #0F1B2A 100%)",
      }}
    >
      <Toaster />

      {/* Nav */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "rgba(11,18,32,0.85)",
          borderColor: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2.5"
            data-ocid="nav.link"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #16C7D3, #0B8FA0)",
              }}
            >
              <Shield size={16} style={{ color: "#fff" }} />
            </div>
            <span className="font-bold text-lg" style={{ color: "#EAF0F7" }}>
              FortifyPass
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="text-sm font-medium transition-colors hover:text-white"
                style={{ color: "#9AA7B5" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#generator"
              data-ocid="nav.primary_button"
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{ background: "#16C7D3", color: "#0B1220" }}
            >
              Get Started
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2"
            style={{ color: "#9AA7B5" }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden border-t px-4 py-4 space-y-3"
            style={{
              background: "rgba(11,18,32,0.97)",
              borderColor: "rgba(255,255,255,0.07)",
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm font-medium py-2"
                style={{ color: "#9AA7B5" }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#generator"
              className="block text-center px-4 py-2.5 rounded-lg text-sm font-semibold"
              style={{ background: "#16C7D3", color: "#0B1220" }}
              data-ocid="nav.mobile.primary_button"
            >
              Get Started
            </a>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="pt-24 pb-16 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6"
                style={{
                  background: "rgba(22,199,211,0.1)",
                  color: "#16C7D3",
                  border: "1px solid rgba(22,199,211,0.2)",
                }}
              >
                <Zap size={12} />
                ML-powered password intelligence
              </div>

              <h1
                className="text-5xl md:text-6xl font-bold mb-5 leading-tight"
                style={{ color: "#EAF0F7", letterSpacing: "-0.02em" }}
              >
                Assess. <span style={{ color: "#16C7D3" }}>Secure.</span>{" "}
                Generate.
              </h1>

              <p
                className="text-lg max-w-xl mx-auto mb-10"
                style={{ color: "#9AA7B5", lineHeight: "1.7" }}
              >
                Real-time password strength analysis using entropy calculation,
                pattern recognition, and smart suggestions — all processed
                locally in your browser.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="#analyzer"
                  data-ocid="hero.primary_button"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 hover:brightness-110 active:scale-95"
                  style={{ background: "#16C7D3", color: "#0B1220" }}
                >
                  Analyze a Password
                </a>
                <a
                  href="#generator"
                  data-ocid="hero.secondary_button"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 active:scale-95"
                  style={{
                    background: "rgba(22,199,211,0.1)",
                    color: "#16C7D3",
                    border: "1px solid rgba(22,199,211,0.25)",
                  }}
                >
                  Generate Password
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Password Evaluator */}
        <PasswordEvaluator />

        {/* Password Generator */}
        <PasswordGenerator />

        {/* Feature trio */}
        <section id="tips" className="py-20 px-4">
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
                How It Works
              </h2>
              <p className="text-center mb-12" style={{ color: "#9AA7B5" }}>
                Three pillars of password intelligence
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {FEATURES.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="card-surface rounded-2xl p-7"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                      style={{
                        background: "rgba(22,199,211,0.12)",
                        border: "1px solid rgba(22,199,211,0.2)",
                      }}
                    >
                      <f.icon size={22} style={{ color: "#16C7D3" }} />
                    </div>
                    <h3
                      className="text-lg font-semibold mb-2"
                      style={{ color: "#EAF0F7" }}
                    >
                      {f.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#9AA7B5" }}
                    >
                      {f.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Security Tips */}
        <section className="py-20 px-4">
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
                Security Best Practices
              </h2>
              <p className="text-center mb-12" style={{ color: "#9AA7B5" }}>
                Proven strategies to protect your digital identity
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {TIPS.map((tip, i) => (
                  <motion.div
                    key={tip.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="rounded-xl p-6"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mb-4"
                      style={{
                        background: "rgba(22,199,211,0.15)",
                        color: "#16C7D3",
                      }}
                    >
                      {i + 1}
                    </div>
                    <h4
                      className="font-semibold mb-2"
                      style={{ color: "#EAF0F7" }}
                    >
                      {tip.title}
                    </h4>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#9AA7B5" }}
                    >
                      {tip.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="mt-10 border-t"
        style={{
          borderColor: "rgba(255,255,255,0.07)",
          background: "rgba(11,18,32,0.6)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #16C7D3, #0B8FA0)",
                  }}
                >
                  <Shield size={16} style={{ color: "#fff" }} />
                </div>
                <span
                  className="font-bold text-lg"
                  style={{ color: "#EAF0F7" }}
                >
                  FortifyPass
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#7F8B9A" }}
              >
                A privacy-first password security tool. All analysis runs
                entirely in your browser — your passwords never leave your
                device.
              </p>
            </div>
            <div>
              <h5
                className="text-sm font-semibold mb-4"
                style={{ color: "#EAF0F7" }}
              >
                Tools
              </h5>
              <ul className="space-y-2">
                {["Analyzer", "Generator", "Tips"].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: "#7F8B9A" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5
                className="text-sm font-semibold mb-4"
                style={{ color: "#EAF0F7" }}
              >
                Resources
              </h5>
              <ul className="space-y-2">
                {["Security Guide", "Password Policy", "Privacy"].map(
                  (item) => (
                    <li key={item}>
                      <span className="text-sm" style={{ color: "#7F8B9A" }}>
                        {item}
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>

          <div
            className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-sm"
            style={{ borderColor: "rgba(255,255,255,0.07)", color: "#7F8B9A" }}
          >
            <span>
              © {new Date().getFullYear()} FortifyPass. All analysis is local
              and private.
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
              style={{ color: "#7F8B9A" }}
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
