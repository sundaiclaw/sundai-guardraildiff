# GuardrailDiff

## What it does
GuardrailDiff uses AI to compare old/new policy text and flags risk deltas, regressions, abuse paths, and mitigations.

## How to Run (from zero)
### Prerequisites
- Git
- Node.js 18+

### Setup
1. `git clone https://github.com/sundaiclaw/sundai-guardraildiff.git`
2. `cd sundai-guardraildiff`
3. `npm install`

### Run
1. `CC_API_KEY=<your_key> CC_BASE_URL=https://computecommunity.com/sundai-server/v1 CC_MODEL=MiniMaxAI/MiniMax-M2.5 npm start`
2. Open `http://localhost:10000`

## Limitations
- No policy schema validation; plain-text comparison only.
- Output quality depends on clarity of source text.

Build on Sundai Club on March 8, 2026  
Sundai Project: TO_BE_FILLED
