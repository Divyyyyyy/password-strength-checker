const commonPatterns = [
  "password",
  "qwerty",
  "letmein",
 "welcome",
  "admin",
  "iloveyou",
  "football",
  "monkey",
  "dragon",
  "baseball",
  "divyaraj",
];

const sequentialRegex =
  /(0123|1234|2345|3456|4567|5678|6789|9876|abcd|bcde|cdef|dcba)/i;

export function isCommonPattern(pw) {
  if (!pw) return false;
  const normalized = pw.toLowerCase();
  return commonPatterns.some((pattern) => normalized.includes(pattern));
}

export function estimateEntropy(password) {
  if (!password) return 0;
  let charsetSize = 0;
  if (/[a-z]/.test(password)) charsetSize += 26;
  if (/[A-Z]/.test(password)) charsetSize += 26;
  if (/\d/.test(password)) charsetSize += 10;
  if (/[^A-Za-z0-9\s]/.test(password)) charsetSize += 32;
  if (/\s/.test(password)) charsetSize += 1;
  if (!charsetSize) return 0;
  const entropy = Math.log2(Math.pow(charsetSize, password.length));
  return Math.round(entropy);
}

export function formatDuration(seconds) {
  if (!isFinite(seconds) || seconds <= 0) return "<1 sec";
  const units = [
    { label: "sec", value: 60 },
    { label: "min", value: 60 },
    { label: "hr", value: 24 },
    { label: "days", value: 365 },
    { label: "years", value: 100 },
  ];
  let time = seconds;
  let label = "sec";
  for (const unit of units) {
    if (time < unit.value) break;
    time /= unit.value;
    label = unit.label;
  }
  if (time >= 1000) return "> centuries";
  return `${time.toFixed(time >= 10 ? 1 : 2)} ${label}`;
}

export function estimateCrackTimes(entropyBits) {
  if (!entropyBits) return { offline: "–", online: "–" };
  const offlineSpeed = 1e10;
  const onlineSpeed = 100;
  const combinations = Math.pow(2, entropyBits);
  return {
    offline: formatDuration(combinations / offlineSpeed),
    online: formatDuration(combinations / onlineSpeed),
  };
}

export function collectWarnings(password) {
  if (!password) return [];
  const warnings = [];
  if (password.length < 8) warnings.push("Length under 8 characters.");
  if (!/[A-Z]/.test(password)) warnings.push("Missing uppercase letters.");
  if (!/[a-z]/.test(password)) warnings.push("Missing lowercase letters.");
  if (!/\d/.test(password)) warnings.push("Missing digits.");
  if (!/[^A-Za-z0-9\s]/.test(password)) warnings.push("Missing symbols.");
  if (/(.)\1{2,}/.test(password)) warnings.push("Contains repeated characters.");
  if (sequentialRegex.test(password))
    warnings.push("Contains keyboard or numeric sequences.");
  if (isCommonPattern(password))
    warnings.push("Matches known leaked/common patterns.");
  return warnings;
}

export function buildRecommendations(password) {
  const recs = [];
  if (!password) {
    recs.push("Start typing to receive tailored guidance.");
    return recs;
  }
  if (password.length < 12) recs.push("Increase length to at least 12 characters.");
  if (password.length >= 12 && password.length < 16)
    recs.push("Stretch to 16+ characters for elite strength.");
  if (!(/[A-Z]/.test(password) && /[a-z]/.test(password)))
    recs.push("Blend uppercase and lowercase letters.");
  if (!/\d/.test(password)) recs.push("Add numbers to diversify the charset.");
  if (!/[^A-Za-z0-9\s]/.test(password))
    recs.push("Sprinkle in a few special characters.");
  if (!/\s/.test(password) && password.length >= 8)
    recs.push("Consider a multi-word passphrase with spaces.");
  recs.push("Store it in a password manager and enable MFA.");
  return [...new Set(recs)];
}

export function evaluateRisks(password, entropy) {
  const risks = [
    {
      id: "bruteForce",
      label: "Brute Force",
      level: entropy < 60 ? "high" : entropy < 80 ? "medium" : "low",
      note: entropy
        ? `Estimated offline crack time ${estimateCrackTimes(entropy).offline}.`
        : "Too short to estimate.",
    },
    {
      id: "dictionary",
      label: "Dictionary Attack",
      level: isCommonPattern(password) || sequentialRegex.test(password) ? "high" : "medium",
      note: isCommonPattern(password)
        ? "Detected in leaked patterns."
        : "Unique words lower risk.",
    },
    {
      id: "credentialStuffing",
      label: "Credential Stuffing",
      level: "medium",
      note: "Use unique passwords per site + MFA.",
    },
    {
      id: "rainbow",
      label: "Rainbow Tables",
      level: password.length < 12 ? "high" : "medium",
      note: "Unsalted hashes fall instantly.",
    },
    {
      id: "phishing",
      label: "Phishing",
      level: "medium",
      note: "Only user awareness & MFA mitigate.",
    },
    {
      id: "shoulder",
      label: "Shoulder Surfing",
      level: password.length < 6 ? "high" : "medium",
      note: "Shield screens; favor passphrases.",
    },
  ];
  return risks;
}

export function analyzePassword(password) {
  if (typeof password !== "string") {
    return {
      score: 0,
      entropy: 0,
      warnings: [],
      recommendations: [],
      crackTimes: { offline: "–", online: "–" },
      risks: [],
    };
  }
  const entropy = estimateEntropy(password);
  const lengthScore = Math.min(40, password.length * 4);
  const varietyScore =
    (/[a-z]/.test(password) ? 10 : 0) +
    (/[A-Z]/.test(password) ? 10 : 0) +
    (/\d/.test(password) ? 10 : 0) +
    (/[^A-Za-z0-9\s]/.test(password) ? 15 : 0) +
    (/\s/.test(password) ? 5 : 0);
  const penalty =
    (/(.)\1{2,}/.test(password) ? 15 : 0) +
    (sequentialRegex.test(password) ? 10 : 0) +
    (isCommonPattern(password) ? 25 : 0);
  const rawScore = lengthScore + varietyScore - penalty;
  const score = Math.max(0, Math.min(100, rawScore));

  return {
    score,
    entropy,
    warnings: collectWarnings(password),
    recommendations: buildRecommendations(password),
    crackTimes: estimateCrackTimes(entropy),
    risks: evaluateRisks(password, entropy),
  };
}

export const attackCatalog = [
  {
    id: "bruteForce",
    name: "Offline Brute Force",
    description:
      "Specialized GPUs attempt every combination. Entropy is the only defense.",
    mitigation: "Use 16+ char passphrases, MFA, rate limits.",
    speed: "10T guesses/sec",
  },
  {
    id: "dictionary",
    name: "Dictionary Attack",
    description: "Automates common words, leetspeak swaps, and years.",
    mitigation: "Random words & separators defeat static lists.",
    speed: "Millions/sec",
  },
  {
    id: "credentialStuffing",
    name: "Credential Stuffing",
    description: "Breached credentials replayed across apps and portals.",
    mitigation: "Unique manager-generated passwords per site.",
    speed: "Thousands logins/min",
  },
  {
    id: "rainbow",
    name: "Rainbow Tables",
    description: "Precomputed hash lookups crack unsalted passwords instantly.",
    mitigation: "Modern salted hashing (bcrypt/Argon2).",
    speed: "Instant lookup",
  },
  {
    id: "phishing",
    name: "Phishing & MFA Fatigue",
    description: "Social engineering tricks users into revealing secrets.",
    mitigation: "Security keys, phishing-resistant MFA, training.",
    speed: "Minutes once tricked",
  },
  {
    id: "shoulder",
    name: "Shoulder Surfing",
    description: "Visual capture via cameras or observation in public spaces.",
    mitigation: "Screen shields, biometrics, passkeys.",
    speed: "Real time",
  },
];

