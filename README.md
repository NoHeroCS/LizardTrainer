# Lizard Live Trainer

A static, browser-based live cash-game poker scenario trainer. No build step or server required.

## Run locally
Open `index.html` in a modern browser.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `lizard-live-trainer`).
2. Upload `index.html` and this README to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. GitHub will provide the Pages URL after deployment.

## What's included
- Six authored scenario prompts covering multiway pots, preflop, 3-bet pots, limped pots, squeezes, range/nut-advantage concepts, and position.
- Multiple-choice decisions with immediate feedback and score tracking.
- Range shorthand plus an illustrative 13×13 starting-hand grid.
- Filters for scenario category and strategic theme.

## Important limitations
This is a scenario trainer, not a solver or a full poker engine. It does not calculate equity, pot odds, combo weights, randomized deals, or dynamically progress through every street. Range grids are illustrative, not exact weighted ranges. The stake and stack selectors are presentation presets in this starter version and do not rescale scenario arithmetic.

For accurate study, treat each explanation as a coaching prompt and verify close decisions against your own ranges and live-game reads.
