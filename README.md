# CineBalance

Adaptive movie raffle for recurring movie nights. Everyone puts movies in the urn, a 35mm reel
picks one at random, and the next round's slots are rebalanced deterministically.

**Live app:** https://epersonf.github.io/cinebalance/

## Balance modes

| Mode | Rule after a draw |
| --- | --- |
| Fixed urn | The winner hands up to `N - 1` slots to the others; the urn size never changes. |
| Free cap | The winner loses one slot; everyone else recovers one, up to the initial quota. |

### A rule added to the fixed urn

With three or more people, the winner can hold fewer than `N - 1` slots even when the initial quota
is a multiple of `N - 1`: for a trio starting at `(2, 2, 2)`, wins by A, B and A reach a point where
A has one slot but owes two. In that case the winner cedes only what they have. Ceded slots go to
those with the fewest, ties broken by sign-up order. No balance goes negative and the urn size stays
constant, without adding randomness.

Movies above a reduced quota are not deleted: they wait on a bench and stay out of the draw.

## Development

```bash
npm install
npm run dev     # local server
npm test        # test suite
npm run build   # type check and production build
npm run lines   # enforce the 150-line file limit
```

## Architecture

- `src/modules/pool/domain` — the ontology and rules: pool, participant, movie, draw, quota policies.
- `src/modules/pool/application` — observable store, state persister (observer) and backup.
- `src/modules/pool/infrastructure` — `localStorage`, serialization, image compression.
- `src/modules/*` — one module per screen, exposed through its `index.ts`.
- `src/app` — composition root, navigation and screen selection.
- `src/shared` — reusable UI kit, events and constants.

Data lives only in the browser (`localStorage`, key `cinebalance_state_v1`). Use the backup export to
move it between devices. Interface copy is in Portuguese; code and documentation are in English.
