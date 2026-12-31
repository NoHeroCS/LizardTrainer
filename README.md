# Lizard Live Trainer v3

A self-contained, original, static NLHE live-cash trainer. No backend, login,
external libraries, or proprietary assets. Open index.html locally; for GitHub
Pages, extract all files to the repository root and publish that root. The app
saves anonymous scoring stats in browser localStorage. GitHub Pages is not
necessarily private, even if its source repository is private.

## What's new

- Compact table-first design; Hero remains at the bottom, positions are in
  clockwise action order, cards sit above seat boxes, and individual street
  commitments appear as chips in front of seats. Folded seats are dimmed.
- Each seat shows position, remaining stack, and a tiny top-right type icon.
  Tap a seat for reads, the observed line, and its assumed complete preflop
  range. A 169-cell grid shows exact available combos after removing Hero and
  visible community cards. Unknown and folded seats do not invent a range.
- One cumulative action recap immediately below the table, including blinds,
  folds, calls, raises, checks and board cards by street. It grows vertically.
- 14 authored scenarios, including dynamic preflop, flop and turn starts;
  river drills; multiway, single-raised, limped, squeeze, 3-bet caller and
  3-bettor spots. Nine-handed by default. Short-handed options use compatible
  original spots, not fabricated seats. Filter by actual depth, format and
  starting street; choose stakes to scale amounts and actual blind postings.
- Action-only choices with multiple concrete legal bet/raise sizes. Select an
  action and receive feedback, then Continue to let opponents act and advance
  the hand. Fold/call/raise outcomes actually change the hand, its stacks and
  pot. Showdowns reveal surviving hands and their exact best five cards.
- Authored opponent policies are deterministic, with private preset cards
  and runouts, not a stochastic opponent model. On some alternate choices the
  hand still plays through but the decision is explicitly **not graded**.
  Coaching scores are illustrative judgments, not solver-certified EV.
- Rake is omitted. Pot display includes committed current-street bets (chips
  in front of seats are a visual reference, not additional money).

## Testing

Run `node test-engine.js` and `node test-ui.js`. The engine test exercises
6,118 paths across the four stake structures, including 2,306 showdowns.
It tests chip conservation, legal betting and exact regression cases (e.g.
98 on T76, T7 on 986, 65 on 987, and AK spades missing a flush on 986ss-2h-Ad).
The DOM contract test checks the app's actual event handlers without a browser.
Run `node test-evaluator.js` for exhaustive five-card category counts.

The current engine supports ordinary no-limit raises, all-ins, returns of
uncalled wagers, split pots and contribution-based side pots. It is not a
complete casino rules implementation (e.g. cumulative short all-in reopening
and house-specific odd-chip conventions require further review). There is no
Monte Carlo equity calculation or postflop range weighting.

## Importing your own packs

The included `scenario-pack-example.json` is a version-3 scenario; import
packs through Training Controls. Old version-1 snapshots do **not** contain the
state and legal action data required to play branching hands, so they are
rejected explicitly. Importing does not overwrite built-in scenarios or
automatically persist packs between reloads.

Each scenario includes:
- `id`, `title`, `category`, `depth` (BB), Hero position `hero` and `cards`.
- Five distinct `board` cards in rank/suit format: e.g. As, Td, 6c. Each villain
  has distinct `cards`, a `type`, `read`, and shorthand `range`.
- `prefix`: ordered tuples [street, position, kind, amount?], using base
  $1/$2 dollars (raise-to/bet amount). Missing preflop non-participants fold
  automatically when passed; explicitly include all required calls/checks.
- `start`: the street at the first Hero decision. The prefix must end with
  Hero due to act. Unknown seats are folded where legally appropriate.
- `plans`: deterministic per-street/per-position opponent response policy;
  `callTo` is the maximum base-dollar street commitment, `callRatio` compares
  call to pot minus call, `callAll` permits any call, `bet` may be a dollar value
  or {pct: 0.66}, and `raise` can specify to, mult and max.
- `coach`: conditional street-specific rubrics (or arrays of rubrics) with `ratings` entries by
  kind, numeric grade 0–3, explanation, optional size bounds or pot fractions.
  `suggest` adds exact candidate sizes. A nonmatching branch is ungraded.
- `short`: true for compatible heads-up versions. The importer validates
  card uniqueness, range syntax, initial action order and legal prefix.

A previous v2 copy remains separate. No data or personal strategy notes are
transmitted by the app itself.
