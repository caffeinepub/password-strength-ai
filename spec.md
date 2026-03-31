# Password Strength AI

## Current State
New project with empty backend and no frontend yet.

## Requested Changes (Diff)

### Add
- Real-time password strength analyzer with entropy calculation, pattern recognition, and heuristic scoring
- Visual semicircular strength gauge (0–100% with label: Weak/Fair/Good/Strong/Excellent)
- Detailed checklist breakdown: length, uppercase, lowercase, numbers, symbols, common patterns, dictionary words
- Suggestions panel: style-aware improved patterns and secure alternatives
- Password generator with customizable rules: length slider, character type toggles (uppercase, lowercase, numbers, symbols, exclude similar)
- Passphrase generator as an alternative strategy
- Copy-to-clipboard support
- Landing page structure: hero, evaluator card, generator card, features section

### Modify
- Backend: minimal actor (no persistent data needed -- all analysis is frontend logic)

### Remove
- Nothing

## Implementation Plan
1. Backend: minimal Motoko actor (no state needed)
2. Frontend: password analysis engine (entropy, zxcvbn-inspired heuristics, pattern detection)
3. Frontend: PasswordEvaluator component with strength gauge, checklist, suggestions
4. Frontend: PasswordGenerator component with slider and toggles
5. Frontend: App layout with dark-mode SaaS design matching design preview
