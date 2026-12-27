# Lizard Live Trainer

A private, static browser app for practicing live cash-game decisions. No backend, account, analytics, or network requests are required. Open `index.html` locally or publish the folder to GitHub Pages.

## Deploy to GitHub Pages
1. Create a private GitHub repository.
2. Upload `index.html`, `README.md`, and `scenario-pack-example.json` to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the Pages URL GitHub provides.

## Importing scenario packs
Use the Import scenario pack control in the app. JSON format:

```json
{
  "version": 1,
  "scenarios": [
    {
      "id": "CUSTOM01",
      "title": "Example decision",
      "category": "Multiway",
      "stakes": "1/2",
      "depth": 150,
      "hero": "A♠ K♠",
      "pos": "BTN",
      "pot": 42,
      "eff": 300,
      "board": "K♦ 9♠ 4♠",
      "players": [["UTG", "TAG regular", "$300"], ["BTN", "Hero", "$300"]],
      "profile": "Opponent description and tendencies.",
      "history": ["UTG opens to $12", "BTN calls $12", "Flop K♦ 9♠ 4♠", "UTG checks"],
      "question": "What should Hero do?",
      "villainRange": "77+, AQs+, KQs, AQo+",
      "review": "Explain the key strategic concepts.",
      "choices": [["Check", 2, "Reasoning for this action."], ["Bet $15", 3, "Why this is best."], ["Bet $30", 1, "Why this is inferior."], ["Bet $60", 0, "Why this is a mistake."]]
    }
  ]
}
```

Each choice is `[action label, grade, explanation]`; grades are 0 (mistake), 1 (inferior/questionable), 2 (good/acceptable), 3 (best). Keep labels to the action and sizing only; explanations appear after selection.

## Important limitations in this first build
- The current library contains a small starter set of authored scenarios, not hundreds of validated hands.
- Grades and explanations are authored coaching judgments, not live solver calculations.
- Range grid currently displays available combo estimates for hand classes, not a range-filtered equity calculator. Villain range text is shown separately.
- Stakes and stack selectors are presentation controls in this build; they do not rescale the underlying hand history.
- This version presents one decision per authored scenario. Full street-by-street branching, true card/deck validation, side-pot accounting, range-vs-hand equity enumeration, and solver-backed EV are planned engine work.

The purpose of this first version is to establish the interface, action-history format, importable hand packs, and grading presentation without pretending that unimplemented calculations are already accurate.
