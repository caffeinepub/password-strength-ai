export type StrengthLabel =
  | "Weak"
  | "Fair"
  | "Moderate"
  | "Strong"
  | "Excellent";

export interface PasswordAnalysis {
  score: number;
  entropy: number;
  label: StrengthLabel;
  checks: PasswordCheck[];
  patterns: string[];
  feedback: string[];
  charsetSize: number;
}

export interface PasswordCheck {
  id: string;
  label: string;
  passed: boolean;
}

const COMMON_PASSWORDS = [
  "password",
  "123456",
  "password1",
  "qwerty",
  "letmein",
  "monkey",
  "dragon",
  "master",
  "abc123",
  "football",
  "iloveyou",
  "admin",
  "welcome",
  "login",
  "hello",
  "shadow",
  "sunshine",
  "princess",
  "superman",
  "michael",
  "jessica",
  "charlie",
  "donald",
  "harley",
  "hunter",
  "trustno1",
  "baseball",
  "passw0rd",
  "pa$$word",
  "12345678",
  "1234567890",
  "qwerty123",
  "access",
  "batman",
  "zxcvbn",
];

const KEYBOARD_PATTERNS = [
  "qwerty",
  "asdf",
  "zxcv",
  "qwert",
  "asdfg",
  "zxcvb",
  "qwertyui",
  "asdfghjk",
  "zxcvbnm",
  "1234",
  "12345",
  "123456",
  "1234567",
  "0987",
  "9876",
];

export const WORD_LIST = [
  "apple",
  "bridge",
  "castle",
  "dance",
  "eagle",
  "falcon",
  "garden",
  "harbor",
  "island",
  "jungle",
  "knight",
  "lantern",
  "marble",
  "nimble",
  "ocean",
  "palace",
  "quartz",
  "river",
  "silver",
  "tiger",
  "umbrella",
  "violet",
  "winter",
  "yellow",
  "zenith",
  "anchor",
  "breeze",
  "canyon",
  "desert",
  "ember",
  "forest",
  "glacier",
  "harvest",
  "ignite",
  "jasmine",
  "kestrel",
  "lemon",
  "meadow",
  "nebula",
  "orbit",
  "pebble",
  "quiver",
  "radiant",
  "storm",
  "turquoise",
  "unfold",
  "valiant",
  "wander",
  "xenon",
  "yonder",
  "azure",
  "bronze",
  "chrome",
  "drift",
  "eclipse",
  "flare",
  "gravel",
  "haven",
  "iron",
  "jewel",
  "kelp",
  "lunar",
  "mist",
  "neon",
  "opal",
  "prism",
  "quest",
  "raven",
  "sapphire",
  "thunder",
  "ultra",
  "vortex",
  "wave",
  "xylem",
  "yoga",
  "zeal",
  "arctic",
  "basalt",
  "coral",
  "dusk",
  "ember",
  "fjord",
  "gust",
  "halo",
  "iris",
  "jade",
  "karma",
  "lava",
  "moss",
  "nova",
  "obsidian",
  "peak",
  "quarry",
  "reed",
  "slate",
  "thorn",
  "umber",
  "vale",
  "wisp",
  "xenolith",
];

export function calculateEntropy(password: string): {
  entropy: number;
  charsetSize: number;
} {
  if (!password) return { entropy: 0, charsetSize: 0 };
  let charsetSize = 0;
  if (/[a-z]/.test(password)) charsetSize += 26;
  if (/[A-Z]/.test(password)) charsetSize += 26;
  if (/[0-9]/.test(password)) charsetSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 32;
  const entropy =
    charsetSize > 0 ? Math.log2(charsetSize ** password.length) : 0;
  return { entropy, charsetSize };
}

export function detectPatterns(password: string): string[] {
  const detected: string[] = [];
  const lower = password.toLowerCase();

  // Sequential letters
  for (let i = 0; i < lower.length - 2; i++) {
    const c1 = lower.charCodeAt(i);
    const c2 = lower.charCodeAt(i + 1);
    const c3 = lower.charCodeAt(i + 2);
    if (c2 === c1 + 1 && c3 === c1 + 2) {
      detected.push("Sequential letters");
      break;
    }
  }

  // Sequential numbers
  for (let i = 0; i < password.length - 2; i++) {
    const c1 = password.charCodeAt(i);
    const c2 = password.charCodeAt(i + 1);
    const c3 = password.charCodeAt(i + 2);
    if (c2 === c1 + 1 && c3 === c1 + 2 && /[0-9]/.test(password[i])) {
      detected.push("Sequential numbers");
      break;
    }
  }

  // Keyboard patterns
  if (KEYBOARD_PATTERNS.some((p) => lower.includes(p))) {
    detected.push("Keyboard pattern");
  }

  // Repeated characters
  if (/(..)\1{2,}/.test(password) || /(.)\1{2,}/.test(password)) {
    detected.push("Repeated characters");
  }

  // Common password
  if (COMMON_PASSWORDS.includes(lower)) {
    detected.push("Common password");
  }

  // All same character type
  if (
    /^[a-z]+$/.test(password) ||
    /^[A-Z]+$/.test(password) ||
    /^[0-9]+$/.test(password)
  ) {
    detected.push("Single character type");
  }

  // Very short
  if (password.length < 8) {
    detected.push("Too short");
  }

  return [...new Set(detected)];
}

export function analyzePassword(password: string): PasswordAnalysis {
  if (!password) {
    return {
      score: 0,
      entropy: 0,
      label: "Weak",
      checks: buildChecks(""),
      patterns: [],
      feedback: [],
      charsetSize: 0,
    };
  }

  const { entropy, charsetSize } = calculateEntropy(password);
  const patterns = detectPatterns(password);
  const lower = password.toLowerCase();

  let score = 0;

  // Length bonuses
  if (password.length >= 8) score += 10;
  if (password.length >= 12) score += 15;
  if (password.length >= 16) score += 20;

  // Character variety
  if (/[a-z]/.test(password)) score += 10;
  if (/[A-Z]/.test(password)) score += 10;
  if (/[0-9]/.test(password)) score += 10;
  if (/[^a-zA-Z0-9]/.test(password)) score += 15;

  // Entropy bonuses
  if (entropy > 40) score += 10;
  if (entropy > 60) score += 10;

  // Deductions
  if (
    /^[a-z]+$/.test(password) ||
    /^[A-Z]+$/.test(password) ||
    /^[0-9]+$/.test(password)
  ) {
    score -= 10;
  }

  if (
    patterns.includes("Sequential letters") ||
    patterns.includes("Sequential numbers")
  ) {
    score -= 15;
  }

  if (patterns.includes("Keyboard pattern")) {
    score -= 20;
  }

  if (COMMON_PASSWORDS.includes(lower)) {
    score -= 40;
  }

  if (patterns.includes("Repeated characters")) {
    score -= 10;
  }

  score = Math.max(0, Math.min(100, score));

  const label = scoreToLabel(score);
  const checks = buildChecks(password);
  const feedback = buildFeedback(password, patterns, score);

  return { score, entropy, label, checks, patterns, feedback, charsetSize };
}

function scoreToLabel(score: number): StrengthLabel {
  if (score <= 20) return "Weak";
  if (score <= 40) return "Fair";
  if (score <= 60) return "Moderate";
  if (score <= 80) return "Strong";
  return "Excellent";
}

function buildChecks(password: string): PasswordCheck[] {
  const lower = password.toLowerCase();
  const patterns = password ? detectPatterns(password) : [];
  return [
    {
      id: "length8",
      label: "At least 8 characters",
      passed: password.length >= 8,
    },
    {
      id: "length12",
      label: "At least 12 characters",
      passed: password.length >= 12,
    },
    {
      id: "uppercase",
      label: "Contains uppercase letter",
      passed: /[A-Z]/.test(password),
    },
    {
      id: "lowercase",
      label: "Contains lowercase letter",
      passed: /[a-z]/.test(password),
    },
    {
      id: "numbers",
      label: "Contains numbers",
      passed: /[0-9]/.test(password),
    },
    {
      id: "symbols",
      label: "Contains symbols",
      passed: /[^a-zA-Z0-9]/.test(password),
    },
    {
      id: "noPatterns",
      label: "No common patterns",
      passed: !patterns.some((p) =>
        [
          "Sequential letters",
          "Sequential numbers",
          "Keyboard pattern",
          "Repeated characters",
        ].includes(p),
      ),
    },
    {
      id: "notCommon",
      label: "Not a common password",
      passed: !COMMON_PASSWORDS.includes(lower),
    },
  ];
}

function buildFeedback(
  password: string,
  patterns: string[],
  score: number,
): string[] {
  const fb: string[] = [];
  if (password.length < 8) fb.push("Make it at least 8 characters long.");
  else if (password.length < 12)
    fb.push("Consider using 12+ characters for better security.");
  if (!/[A-Z]/.test(password)) fb.push("Add uppercase letters (A-Z).");
  if (!/[a-z]/.test(password)) fb.push("Add lowercase letters (a-z).");
  if (!/[0-9]/.test(password)) fb.push("Add numbers (0-9).");
  if (!/[^a-zA-Z0-9]/.test(password))
    fb.push("Add special characters (!@#$%^&*).");
  if (patterns.includes("Keyboard pattern"))
    fb.push("Avoid keyboard patterns like 'qwerty' or 'asdf'.");
  if (
    patterns.includes("Sequential letters") ||
    patterns.includes("Sequential numbers")
  )
    fb.push("Avoid sequential characters like 'abc' or '123'.");
  if (patterns.includes("Repeated characters"))
    fb.push("Avoid repeated characters like 'aaa' or '111'.");
  if (patterns.includes("Common password"))
    fb.push("This is a very common password — change it immediately!");
  if (score >= 80)
    fb.push("Great password! Keep it safe and unique per account.");
  return fb;
}

export function generateSuggestions(
  password: string,
): Array<{ password: string; score: number; strategy: string }> {
  const suggestions: Array<{
    password: string;
    score: number;
    strategy: string;
  }> = [];

  if (!password) {
    suggestions.push({
      password: generatePassphrase(),
      score: 85,
      strategy: "Passphrase",
    });
    suggestions.push({
      password: generateMixed(16),
      score: 92,
      strategy: "Mixed characters",
    });
    return suggestions;
  }

  // Strategy 1: Leetspeak + symbols
  const leet = `${password
    .replace(/a/gi, "@")
    .replace(/e/gi, "3")
    .replace(/i/gi, "!")
    .replace(/o/gi, "0")
    .replace(/s/gi, "$")}#${Math.floor(Math.random() * 99)}`;
  const leetAnalysis = analyzePassword(leet);
  suggestions.push({
    password: leet,
    score: leetAnalysis.score,
    strategy: "Leet + symbols",
  });

  // Strategy 2: Capitalize + numbers + symbol
  const caps = `${password.charAt(0).toUpperCase() + password.slice(1).toLowerCase() + Math.floor(Math.random() * 999)}!`;
  const capsAnalysis = analyzePassword(caps);
  suggestions.push({
    password: caps,
    score: capsAnalysis.score,
    strategy: "Capitalize + numbers",
  });

  // Strategy 3: Insert special chars at positions
  const symbols = "!@#$%^&*";
  const sym = symbols[Math.floor(Math.random() * symbols.length)];
  const mid = Math.floor(password.length / 2);
  const inserted = `${password.slice(0, mid)}${sym}${password.slice(mid).toUpperCase()}${Math.floor(Math.random() * 99)}`;
  const insertedAnalysis = analyzePassword(inserted);
  suggestions.push({
    password: inserted,
    score: insertedAnalysis.score,
    strategy: "Insert & transform",
  });

  // Strategy 4: Passphrase
  const passphrase = generatePassphrase();
  const passphraseAnalysis = analyzePassword(passphrase);
  suggestions.push({
    password: passphrase,
    score: passphraseAnalysis.score,
    strategy: "Passphrase",
  });

  // Strategy 5: Full random
  const random = generateMixed(16);
  const randomAnalysis = analyzePassword(random);
  suggestions.push({
    password: random,
    score: randomAnalysis.score,
    strategy: "Full random",
  });

  return suggestions.sort((a, b) => b.score - a.score);
}

export function generatePassphrase(wordCount = 4, separator = "-"): string {
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    const word = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    words.push(word.charAt(0).toUpperCase() + word.slice(1));
  }
  return `${words.join(separator)}${Math.floor(Math.random() * 99)}`;
}

export function generateMixed(
  length: number,
  opts: GeneratorOptions = {},
): string {
  const {
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = true,
    excludeSimilar = false,
  } = opts;

  let chars = "";
  if (lowercase)
    chars += excludeSimilar
      ? "abcdefghjkmnpqrstuvwxyz"
      : "abcdefghijklmnopqrstuvwxyz";
  if (uppercase)
    chars += excludeSimilar
      ? "ABCDEFGHJKMNPQRSTUVWXYZ"
      : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (numbers) chars += excludeSimilar ? "23456789" : "0123456789";
  if (symbols) chars += "!@#$%^&*()-_=+[]{}|;:,.<>?";

  if (!chars) chars = "abcdefghijklmnopqrstuvwxyz";

  let result = "";
  if (lowercase && chars.includes("a"))
    result += "abcdefghjkmnpqrstuvwxyz"[
      Math.floor(Math.random() * (excludeSimilar ? 22 : 26))
    ];
  if (uppercase && chars.includes("A"))
    result += "ABCDEFGHJKMNPQRSTUVWXYZ"[
      Math.floor(Math.random() * (excludeSimilar ? 22 : 26))
    ];
  if (numbers)
    result += (excludeSimilar ? "23456789" : "0123456789")[
      Math.floor(Math.random() * (excludeSimilar ? 8 : 10))
    ];
  if (symbols)
    result += "!@#$%^&*()-_=+[]{}|;:,.<>?"[Math.floor(Math.random() * 25)];

  while (result.length < length) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }

  return result
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("")
    .slice(0, length);
}

export interface GeneratorOptions {
  uppercase?: boolean;
  lowercase?: boolean;
  numbers?: boolean;
  symbols?: boolean;
  excludeSimilar?: boolean;
  passphrase?: boolean;
}

export function getScoreColor(score: number): string {
  if (score <= 20) return "#EF4444";
  if (score <= 40) return "#F97316";
  if (score <= 60) return "#EAB308";
  if (score <= 80) return "#22C55E";
  return "#16C7D3";
}

export function getLabelColor(label: StrengthLabel): string {
  const map: Record<StrengthLabel, string> = {
    Weak: "#EF4444",
    Fair: "#F97316",
    Moderate: "#EAB308",
    Strong: "#22C55E",
    Excellent: "#16C7D3",
  };
  return map[label];
}
