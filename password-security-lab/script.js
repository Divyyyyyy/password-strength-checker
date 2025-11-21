const passwordInput = document.getElementById("passwordInput");
const toggleVisibilityBtn = document.getElementById("toggleVisibility");
const strengthGauge = document.getElementById("strengthGauge");
const strengthLabel = document.getElementById("strengthLabel");
const entropyStat = document.getElementById("entropyStat");
const offlineStat = document.getElementById("offlineStat");
const onlineStat = document.getElementById("onlineStat");
const warningList = document.getElementById("warningList");
const recommendationList = document.getElementById("recommendationList");
const attackRiskList = document.getElementById("attackRiskList");
const bestPracticeList = document.getElementById("bestPracticeList");
const attackCardsContainer = document.getElementById("attackCards");
const simulationOutput = document.getElementById("simulationOutput");
const attackCount = document.getElementById("attackCount");

const attackCatalog = [
  {
    id: "bruteForce",
    name: "Offline Brute Force",
    description:
      "High-speed GPU rigs iterate every combination. Weak entropy falls in minutes.",
    speed: "10 trillion guesses/sec",
    mitigation: "Use 14+ char passphrases + MFA.",
  },
  {
    id: "dictionary",
    name: "Dictionary Attack",
    description:
      "Automated scripts swap common words, leetspeak, and years from leaked wordlists.",
    speed: "Millions guesses/sec",
    mitigation: "Avoid common words, add randomness.",
  },
  {
    id: "credentialStuffing",
    name: "Credential Stuffing",
    description:
      "Stolen username/password pairs are replayed across other websites.",
    speed: "Thousands login attempts/min",
    mitigation: "Unique credentials per site + password manager.",
  },
  {
    id: "rainbow",
    name: "Rainbow Tables",
    description:
      "Precomputed hashes match unsalted passwords instantly. Fast for legacy systems.",
    speed: "Instant lookups",
    mitigation: "Use salted hashing & modern KDFs.",
  },
  {
    id: "phishing",
    name: "Phishing",
    description:
      "Social engineering tricks users into typing passwords into fake portals.",
    speed: "Minutes once lure clicked",
    mitigation: "Educate users; look for MFA prompts.",
  },
  {
    id: "shoulder",
    name: "Shoulder Surfing",
    description:
      "Attackers observe typing in public spaces or record screens via cameras.",
    speed: "Real-time capture",
    mitigation: "Shield screens, use biometrics + MFA.",
  },
];

const bestPractices = [
  {
    id: "length12",
    label: "At least 12 characters",
    check: (pw) => pw.length >= 12,
  },
  {
    id: "length16",
    label: "Ideal 16+ characters",
    check: (pw) => pw.length >= 16,
  },
  {
    id: "mixCase",
    label: "Contains upper & lower case",
    check: (pw) => /[a-z]/.test(pw) && /[A-Z]/.test(pw),
  },
  {
    id: "digitSymbol",
    label: "Numbers & symbols included",
    check: (pw) => /\d/.test(pw) && /[^A-Za-z0-9\s]/.test(pw),
  },
  {
    id: "passphrase",
    label: "Passphrase with 4+ words",
    check: (pw) => pw.trim().split(/\s+/).filter(Boolean).length >= 4,
  },
  {
    id: "noCommonWord",
    label: "Not a common word or keyboard pattern",
    check: (pw) => !isCommonPattern(pw),
  },
  {
    id: "noRepeat",
    label: "No immediate repeated chunks",
    check: (pw) => !/(.+)\1+/.test(pw.toLowerCase()),
  },
  {
    id: "uniqueSite",
    label: "Unique per site (use manager)",
    check: () => true,
  },
];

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
  "summer2024",
];

const sequentialRegex = /(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef)/i;

function isCommonPattern(pw) {
  if (!pw) return false;
  const normalized = pw.toLowerCase();
  return commonPatterns.some((pattern) => normalized.includes(pattern));
}

function analyzePassword(pw) {
  const result = {
    score: 0,
    entropy: 0,
    warnings: [],
    recommendations: [],
    crackTimes: { offline: "–", online: "–" },
    risks: [],
  };

  if (!pw) {
    return result;
  }

  const lengthScore = Math.min(40, pw.length * 4);
  let charsetSize = 0;
  let varietyScore = 0;
  if (/[a-z]/.test(pw)) {
    charsetSize += 26;
    varietyScore += 10;
  }
  if (/[A-Z]/.test(pw)) {
    charsetSize += 26;
    varietyScore += 10;
  }
  if (/\d/.test(pw)) {
    charsetSize += 10;
    varietyScore += 10;
  }
  if (/[^A-Za-z0-9\s]/.test(pw)) {
    charsetSize += 32;
    varietyScore += 15;
  }
  if (/\s/.test(pw)) {
    charsetSize += 1;
    varietyScore += 5;
  }

  const repeatsPenalty = /(.)\1{2,}/.test(pw) ? 15 : 0;
  const sequencePenalty = sequentialRegex.test(pw) ? 10 : 0;
  const dictionaryPenalty = isCommonPattern(pw) ? 25 : 0;

  const rawScore =
    lengthScore + varietyScore - repeatsPenalty - sequencePenalty - dictionaryPenalty;
  result.score = Math.max(0, Math.min(100, rawScore));

  const entropy =
    charsetSize > 0 ? Math.round(Math.log2(Math.pow(charsetSize, pw.length))) : 0;
  result.entropy = entropy;
  result.crackTimes = estimateCrackTimes(entropy);
  result.risks = evaluateRisks(pw, result);

  result.warnings = collectWarnings(pw);
  result.recommendations = buildRecommendations(pw, result.warnings);

  return result;
}

function estimateCrackTimes(entropyBits) {
  if (!entropyBits) {
    return { offline: "–", online: "–" };
  }

  const offlineSpeed = 1e10; // guesses/sec
  const onlineSpeed = 100; // throttled
  const combinations = Math.pow(2, entropyBits);

  const offlineSeconds = combinations / offlineSpeed;
  const onlineSeconds = combinations / onlineSpeed;

  return {
    offline: formatDuration(offlineSeconds),
    online: formatDuration(onlineSeconds),
  };
}

function formatDuration(seconds) {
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
    if (time < unit.value) {
      label = label;
      break;
    }
    time /= unit.value;
    label = unit.label;
  }

  if (time >= 1000) {
    return "> centuries";
  }
  return `${time.toFixed(time >= 10 ? 1 : 2)} ${label}`;
}

function collectWarnings(pw) {
  const warnings = [];
  if (pw.length < 8) warnings.push("Length under 8 characters.");
  if (!/[A-Z]/.test(pw)) warnings.push("No uppercase letters.");
  if (!/[a-z]/.test(pw)) warnings.push("No lowercase letters.");
  if (!/\d/.test(pw)) warnings.push("No digits.");
  if (!/[^A-Za-z0-9\s]/.test(pw)) warnings.push("Missing symbols.");
  if (/(.)\1{2,}/.test(pw)) warnings.push("Contains repeated characters.");
  if (sequentialRegex.test(pw))
    warnings.push("Contains keyboard or numeric sequences.");
  if (isCommonPattern(pw)) warnings.push("Matches known leaked patterns.");
  if (pw.toLowerCase().includes("password"))
    warnings.push("Never reuse the word 'password'.");
  return warnings;
}

function buildRecommendations(pw, warnings) {
  const recs = [];
  if (pw.length < 12) recs.push("Upgrade to 12+ characters minimum.");
  if (pw.length >= 12 && pw.length < 16)
    recs.push("Stretch to 16+ characters for high resilience.");
  if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw))
    recs.push("Mix upper and lower case letters.");
  if (!/\d/.test(pw)) recs.push("Blend in numbers for complexity.");
  if (!/[^A-Za-z0-9\s]/.test(pw)) recs.push("Add special symbols.");
  if (!/\s/.test(pw) && pw.length >= 4)
    recs.push("Try a passphrase with spaces (e.g., four random words).");
  if (!warnings.includes("Matches known leaked patterns."))
    recs.push("Store in a password manager to keep it unique.");
  recs.push("Enable multi-factor authentication wherever possible.");
  return [...new Set(recs)];
}

function evaluateRisks(pw, analysis) {
  const risks = [
    {
      id: "bruteForce",
      label: "Brute Force",
      level: analysis.entropy < 60 ? "high" : analysis.entropy < 80 ? "medium" : "low",
      note: `${analysis.crackTimes.offline} offline`,
    },
    {
      id: "dictionary",
      label: "Dictionary",
      level: isCommonPattern(pw) || sequentialRegex.test(pw) ? "high" : "medium",
      note: isCommonPattern(pw)
        ? "Pattern detected in leaked lists."
        : "Unique words lower this risk.",
    },
    {
      id: "credentialStuffing",
      label: "Credential Stuffing",
      level: "medium",
      note: "Always unique per site + MFA.",
    },
    {
      id: "rainbow",
      label: "Rainbow Table",
      level: pw.length < 12 ? "high" : "medium",
      note: "Modern salted hashes mitigate; length still important.",
    },
    {
      id: "phishing",
      label: "Phishing",
      level: "medium",
      note: "Technical strength can't block social engineering.",
    },
    {
      id: "shoulder",
      label: "Shoulder Surfing",
      level: pw.length < 6 ? "high" : "medium",
      note: "Shield screens, favor biometrics.",
    },
  ];
  return risks;
}

function renderWarnings(warnings) {
  warningList.innerHTML = "";
  if (!warnings.length) {
    const li = document.createElement("li");
    li.textContent = "No critical warnings detected.";
    li.style.background = "rgba(104, 247, 169, 0.15)";
    li.style.borderColor = "rgba(104, 247, 169, 0.5)";
    li.style.color = "var(--success)";
    warningList.appendChild(li);
    return;
  }

  warnings.forEach((warn) => {
    const li = document.createElement("li");
    li.textContent = warn;
    warningList.appendChild(li);
  });
}

function renderRecommendations(recs) {
  recommendationList.innerHTML = "";
  recs.forEach((rec) => {
    const li = document.createElement("li");
    li.textContent = rec;
    recommendationList.appendChild(li);
  });
}

function renderRisks(risks) {
  attackRiskList.innerHTML = "";
  risks.forEach((risk) => {
    const card = document.createElement("article");
    card.className = "risk-card";
    card.innerHTML = `
      <strong>${risk.label}</strong>
      <span class="badge ${risk.level}">${risk.level} risk</span>
      <p>${risk.note}</p>
    `;
    attackRiskList.appendChild(card);
  });
}

function renderBestPractices(pw) {
  bestPracticeList.innerHTML = "";
  bestPractices.forEach((check) => {
    const passed = check.check(pw);
    const li = document.createElement("li");
    li.className = "check-item";
    li.innerHTML = `
      <div class="checkmark ${passed ? "pass" : ""}">${
      passed ? "✓" : ""
    }</div>
      <span>${check.label}</span>
    `;
    bestPracticeList.appendChild(li);
  });
}

function renderAttackCards() {
  attackCardsContainer.innerHTML = "";
  attackCatalog.forEach((attack) => {
    const card = document.createElement("article");
    card.className = "attack-card";
    card.innerHTML = `
      <h4>${attack.name}</h4>
      <p>${attack.description}</p>
      <small>Speed: ${attack.speed}</small>
      <small>Mitigation: ${attack.mitigation}</small>
    `;
    const button = document.createElement("button");
    button.textContent = "Simulate";
    button.addEventListener("click", () => runSimulation(attack));
    card.appendChild(button);
    attackCardsContainer.appendChild(card);
  });
  attackCount.textContent = attackCatalog.length.toString();
}

function runSimulation(attack) {
  const pw = passwordInput.value;
  const analysis = analyzePassword(pw);
  let narrative = "";
  switch (attack.id) {
    case "bruteForce":
      narrative = `GPU rigs churn through ${analysis.entropy} bits of entropy, cracking this password in roughly ${analysis.crackTimes.offline}. Longer passphrases push this to centuries.`;
      break;
    case "dictionary":
      narrative = isCommonPattern(pw)
        ? "Dictionary attack succeeds quickly because the password matches leaked patterns."
        : "Dictionary attack struggles because the words don't align with known lists.";
      break;
    case "credentialStuffing":
      narrative =
        "If reused elsewhere, attackers load this credential into bots that replay across popular sites. Unique manager-generated credentials stop this cold.";
      break;
    case "rainbow":
      narrative =
        "Rainbow tables map hashes to original passwords. Legacy systems without salting would reveal this password instantly.";
      break;
    case "phishing":
      narrative =
        "Phishing bypasses technical strength entirely by tricking the user into handing it over—always verify URLs and rely on MFA prompts.";
      break;
    case "shoulder":
      narrative =
        "An attacker filming your keyboard could capture short passwords in seconds. Passphrases and passwordless auth limit exposure.";
      break;
    default:
      narrative = "Attack simulation not available.";
  }
  simulationOutput.textContent = narrative;
}

function updateUI() {
  const pw = passwordInput.value;
  const analysis = analyzePassword(pw);

  strengthGauge.style.width = `${analysis.score}%`;
  strengthLabel.textContent = pw
    ? analysis.score >= 75
      ? "Strong"
      : analysis.score >= 50
      ? "Moderate"
      : "Weak"
    : "Waiting...";
  entropyStat.textContent = pw ? `${analysis.entropy} bits` : "–";
  offlineStat.textContent = analysis.crackTimes.offline;
  onlineStat.textContent = analysis.crackTimes.online;

  renderWarnings(analysis.warnings);
  renderRecommendations(analysis.recommendations);
  renderRisks(analysis.risks);
  renderBestPractices(pw);
}

toggleVisibilityBtn.addEventListener("click", () => {
  const currentType = passwordInput.getAttribute("type");
  passwordInput.setAttribute("type", currentType === "password" ? "text" : "password");
});

passwordInput.addEventListener("input", updateUI);

renderAttackCards();
renderBestPractices("");
renderWarnings([]);
renderRecommendations(["Type a password to get tailored guidance."]);
renderRisks([]);
updateUI();

