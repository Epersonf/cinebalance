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

## Languages

English, Português, Español, Français, Italiano, Deutsch, 中文, 日本語, 한국어, Русский, العربية
(right to left) and हिन्दी. The browser language is picked on first visit and the selector remembers
your choice. Catalogs live in `src/shared/i18n/locales/`; a test checks that each one has every key
and placeholder.

## The math

State after each session: the quota vector $q = (q_1,\dots,q_N)$, with urn size $S = \sum_i q_i$.

**The only random step.** The urn must be full, so person $i$ wins with probability
$P(i \mid q) = q_i / S$. Indices come from `crypto.getRandomValues` with rejection sampling, so there
is no modulo bias. The next state depends only on $q$ and the winner: **a finite Markov chain**.

### Transitions

- Fixed urn: with $c = \min(N-1, q_w)$, the winner gets $q_w - c$ and the $c$ people holding the
  fewest slots get $+1$. Hence $S = N k_0$ always, and $q_i \ge 0$.
- Free cap: $q_w' = \max(0, q_w - 1)$ and $q_i' = \min(k_0, q_i + 1)$ for everyone else.

### Two people, fixed urn: the Ehrenfest model

Let $a = q_A \in \{0,\dots,2k_0\}$. Then $P(a \to a-1) = a/2k_0$ and $P(a \to a+1) = 1 - a/2k_0$.
This is Ehrenfest's two-urn model with $2k_0$ balls. Detailed balance gives

$$\pi(a) = \binom{2k_0}{a} 2^{-2k_0}, \qquad \mathbb{E}[a_{t+1} - k_0 \mid a_t] = \left(1 - \tfrac{1}{k_0}\right)(a_t - k_0)$$

The imbalance shrinks on average every session. The chain has period 2, so $\pi$ is the long-run
fraction of time spent in each state. For $k_0 = 3$: $\pi = (1, 6, 15, 20, 15, 6, 1)/64$.

**Bounded luck.** After $T$ sessions with $W_A$ wins, $q_A = k_0 + T - 2W_A$, so
$|W_A - W_B| = |q_A - q_B| / 2 \le k_0$. This is a guarantee, not an average: independent draws drift
by about $\sqrt{T}$. A streak is also capped, since each win costs a slot.

### Three or more people

While nobody is truncated, $q_i = k_0 + T - N W_i$, which again bounds the gap between wins. It also
shows why truncation is needed: every $q_i \equiv k_0 + T \pmod N$, so quotas below $N-1$ are
reachable even when $k_0$ is a multiple of $N-1$. Truncated rounds break that identity, so from then
on fairness is a long-run property of the chain rather than a hard bound.

### Long-run figures

Computed from the stationary distribution $\pi = \pi P$ of the chains built with the production
rules (`src/test/QuotaChain.ts`), with win share $\sum_q \pi(q)\, q_i / S(q)$.

| Mode | N | k0 | States | Mean urn | Share of wins | Time a given person has 0 slots |
| --- | --- | --- | --- | --- | --- | --- |
| Fixed | 2 | 3 | 7 | 6 | 50% each | 1.6% |
| Fixed | 3 | 2 | 25 | 6 | 33.33% each | 13.2% |
| Fixed | 4 | 3 | 369 | 12 | 25.11% to 24.89% | 9.0% |
| Fixed | 4 | 6 | 2767 | 24 | 25.02% to 24.98% | 1.8% |
| Free cap | 2 | 3 | 10 | 3 | 50% each | 12.5% |
| Free cap | 3 | 3 | 19 | 7.30 | 33.33% each | 1.5% |
| Free cap | 4 | 3 | 31 | 10.55 | 25% each | 0.5% |

### Two things worth knowing

- **Sign-up order matters slightly** in the fixed urn with four people: breaking ties that way gives
  the first person about 0.1 percentage point more than an even share when $k_0 = 3$.
- **Free cap with two people is not the fixed urn.** A win by whoever is below the cap, while the
  other sits at it, removes a slot for good. The urn shrinks from $2k_0$ to $k_0$ and then stays
  there: an Ehrenfest model with $k_0$ balls. With $k_0 = 1$ the winners simply alternate after the
  first draw.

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
