# Lizard Live Trainer — v2 UI prototype

A private-use browser prototype for live cash-game decision training. Open `index.html` in a modern browser.

## v2 interface changes
- Nine-handed is the default table size; Training Controls offers 2–9 handed.
- Poker-table-first layout inspired by the supplied Poker Bankroll Tracker replay screenshots, with seat bubbles, hole cards, board, pot, and compact action recap.
- Opponent type emoji appears in each seat avatar. Tap an opponent seat to open its profile and the scenario's stated range for the line.
- Session stats, scenario filters, stakes, stack depth, and import controls are below the hand.
- Range reference is collapsed by default.

## Current limitations — important
This is still a UI prototype with six hand-authored, one-decision scenarios. It does not yet implement a full street-by-street branching betting engine, live chip movement, accurate per-player contribution accounting, showdown resolution, dynamic range filtering, or solver-backed grades. The street label and board reflect the decision point authored for each scenario; the disabled timeline is a visual scaffold, not a replay engine. Table-size selection changes the display context but does not yet generate new scenario action histories for that player count. Stakes and stack-depth controls are also display controls only.

Grades and coaching are hand-authored, not solver outputs. Do not treat range text as a precise combo enumeration or equity calculation.

## Importing scenarios
Use the existing `scenario-pack-example.json` as a starting point. Each scenario needs `id`, `players`, `history`, and `choices`. Existing fields are retained by the importer.

## Next engineering milestone
Build a validated hand-state engine: legal action order, chip contributions and pot sizes, 52-card deck, hand evaluator, street transitions, branchable decisions, exact card blockers and combos, and explicit showdown. Add multi-street scenarios only after every action sequence and pot calculation passes validation.
