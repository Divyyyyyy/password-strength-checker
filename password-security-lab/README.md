# Password Security Lab

Interactive cybersecurity mini-lab for evaluating password strength, visualising crack-time estimates, and teaching common attack techniques.

## Features

- Instant password strength scoring with entropy, character set, and pattern analysis.
- Estimated time-to-crack for online/offline brute force plus warning badges for risky inputs.
- Playable attack simulations that demonstrate how brute force, dictionary, credential stuffing, rainbow tables, phishing, and shoulder surfing compromise passwords.
- Best practice checklist and guidance for creating resilient passphrases.

## Getting Started

1. Open `index.html` in any modern browser (no build step required).
2. Type a password into the analyzer field.
3. Explore the simulated attack cards to learn how each technique works and how to mitigate it.

## Project Structure

```
password-security-lab/
├── index.html          # Single-page web experience
├── styles.css          # Layout + theming
├── script.js           # Password analytics + attack logic
└── README.md           # Overview and instructions
```

## Roadmap Ideas

- Integrate Have I Been Pwned API for live breach checks.
- Add localization and accessibility refinements.
- Expand simulations with GPU benchmark sliders and MFA demos.

## License

Released under the MIT License. Customize freely for educational or internal awareness workshops.

