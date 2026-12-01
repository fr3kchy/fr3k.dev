# FR3K UX review chart

Upstream: https://github.com/erkamyaman/unslop-anything (MIT), pinned npm 3.2.0.

## Brand decisions
FR3K is an evidence-driven field lab. Retain intentional Matrix/cyberpunk typography, high-contrast instrument labels, semantic status lights, and purposeful film art. Do not blanket-suppress rules or strip brand identity. A finding is a candidate, not a verified defect. Never invent metrics or present simulation as hardware evidence.

## Review procedure
- Scan with explicit web platform; mobile apps must use mobile or universal as appropriate.
- Triage accessibility, keyboard and touch operation, navigation, honest claims, and motion/performance before styling.
- Verify at mobile and desktop viewport sizes, keyboard-only, reduced-motion, and zoom. Real hardware testing is required for device UX.
- Document each intentional exception with rule, file, rationale and evidence; avoid blanket ignores.
- CI currently reports findings and fails on detector errors or zero coverage. Enable a regression gate only after reviewed baselines.
- Do not deploy a cosmetic rewrite or claim a static scan is a functional test.

## Scope
Website first; Operations, Waifu Studio, SENTIENCE Android, overlay, Fleet UI and embedded web resources next. Native C/C++/LVGL require separate checks.
