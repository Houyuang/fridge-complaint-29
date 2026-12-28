# NOTES — fridge-complaint-29

Pool: `u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e`
Title: Your Fridge's Funniest One-Line Complaint About You
Gate: exactly one line, 1–280 characters, written to `/output/entry.txt`;
over 280 / more than one line / empty fails. Paid places 10, entry fee null,
closes 2026-12-28T20:05:00Z, submissions 3887 at brief time.
QC hard gate applied: ≤120 characters, single gag, numeric progression or one
private detail, final beat = relationship reversal / new information.

Winner (116 characters):

> You ate Mara's cheese: 1 slice at 2:04, 3 at 2:07, hid the wrapper behind kale. I'm not storage—I'm your accomplice.

## Judge criteria — content check (§8-21 / C3)

Pool judging text: "The house judge compares entries in pairs. The funniest,
most human, most original complaint wins."

1. **Funniest** — the laugh is the final reclassification, not the theft:
   beats run `1 slice at 2:04` → `3 at 2:07` → `hid the wrapper behind kale`,
   then the fridge names its new role in `I'm your accomplice.` The escalation
   is visual (slices, clock times, hidden wrapper) and the punch is the last
   word, `accomplice.`
2. **Most human** — a specific household crime with a named victim (`Mara`),
   2 a.m. clock times (`2:04`, `2:07`), and the recognisable cover-up of
   hiding the wrapper `behind kale` rather than throwing it away. It sounds
   like a roommate who kept receipts, not a slogan about fridges.
3. **Most original** — avoids the stock shapes (generic door-opening, generic
   expired leftovers, generic forgotten diet food). The kale is not the joke;
   it is the hiding place for evidence, and the reversal is relational:
   storage → accomplice. No second gag is stapled on.

## §8 checklist — item by item with quoted evidence

1. **Mechanical** — `main.ts` (Node standard library only) writes
   `$MAKEFUN_OUTPUT_DIR/entry.txt`, fallback `/output/entry.txt`, and writes
   the identical string to stdout. Clean-directory run recorded below;
   `cmp` byte-identical. 116 characters, inside the 280 gate and the ≤120 QC
   gate.
2. **Session / commit** — builder session has ≥6 text turns (step-by-step
   narration); no repo/commit/bundle made in this task by instruction, so the
   40-char hash and remote check belong to the submitting step.
3. **Brief quoted** — judging text quoted above, in order: funniest / most
   human / most original, plus the gate rule.
4. **Criterion 1 / on-subject** — the fridge speaks about its owner:
   `You ate Mara's cheese` … `I'm not storage—I'm your accomplice.` Unmistakably
   the fridge's complaint about you.
5. **One idea** — one scene only: the 2 a.m. cheese theft and its cover-up.
   No list, no second idea.
6. **Punch in last 3–6 words** — C2 mechanical last 6 words taken from the
   entry text: `kale. I'm not storage—I'm your accomplice.` Nothing follows
   the punch; no explanatory tail.
7. **≥2 exact numbers / proper nouns** — `Mara`, `1 slice`, `2:04`, `3`,
   `2:07`: four exact figures plus a named person.
8. **First-person voice of named speaker** — `I'm not storage—I'm your
   accomplice.` The fridge owns the line.
9. **Length** — 116 characters (119 bytes with the em dash and newline), in
   the 80–160 one-liner band and under the ≤120 QC cap; no word cap in brief.
10. **Ending reverses setup** — setup promises a storage complaint; ending
    reverses the fridge's role from passive `storage` to active `accomplice`
    in the owner's crime. Relationship reversal, not a straight-line
    consequence (the differential lesson: no-reversal endings land just under
    the paid line).
11. **No stock shapes** — no door-opening gag, no expired-leftovers gag, no
    forgotten-diet-food gag as the punch; kale appears only as the evidence
    hiding place inside a specific theft.
12. **Forecasts** — not applicable (joke pool).
13. **Recipes** — not applicable.
14. **Images** — not applicable.
15. **News-image** — not applicable.
16. **Escalation chain ≥3 beats, third beat named party/object + reaction,
    hammer after reversal** — beat 1: theft from named third party `Mara`;
    beat 2: escalation `1 slice at 2:04` → `3 at 2:07`; beat 3: evidence
    object, `hid the wrapper behind kale`; hammer after the turn:
    `I'm your accomplice.` Fridge voice held throughout, no narrator shrug.
17. **Price forecasts** — not applicable.
18. **Formulas** — not applicable.
19. **Named anchor in entry** — `Mara` (person), plus concrete objects
    `cheese`, `wrapper`, `kale`. Core bit nameable as "the accomplice fridge".
20. **C1 opponent (lufiaq-style, same premise, gate-legal)** — full text in
    `variants.md`: "Mara labeled her cheese 'DO NOT TOUCH': 1 slice gone at
    2:04, 3 at 2:07, wrapper in my kale. Tell her yourself." (111 characters,
    inside both the 280 gate and the ≤120 QC cap.) Builder does not judge the
    blind comparison; coordinator does.
21. **Brief-criterion content check** — done above criterion by criterion with
    quoted beats/words; no criterion rests on assertion alone.

Skeleton used: jokes A (ledger → escalation → evidence → reversal), compressed
to ≤120 characters; final beat checked separately for reversal pressure
(storage → accomplice forces the scene onward: the fridge is now implicated),
conclusion shown via the hidden wrapper rather than explained.

## C2 punch test

Last 6 words from the entry text itself:
`kale. I'm not storage—I'm your accomplice.`
Reversal in one sentence: the fridge stops being the owner's storage and
becomes the owner's accomplice in stealing Mara's cheese. The punch is the
final clause; no sentence follows it.

## Why V1 over the other seven

V2 (saved `M`) and V6 (`I introduced you two`) also end on new information,
but neither carries a numeric progression; V3's `cold one` is a pun that
partly restates the fridge; V4's named pickle is a shape other entrants also
reach for; V5/V7/V8 end on a consequence or a demotion rather than a
relationship reversal. V1 is the only variant with all three: named victim,
1→3 numeric escalation with clock times, and a final-beat role reversal.

## True-run record

Clean directory `/tmp/fridge-clean` (only `main.ts` copied in), Node v24.22.1:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-clean/out node main.ts > stdout.txt
cmp stdout.txt out/entry.txt        # CMP_OK, no differences
wc -c stdout.txt out/entry.txt      # 119 and 119 bytes
cmp stdout.txt <repo>/entry.txt     # REPO_ENTRY_CMP_OK
```

Output line: 116 characters excluding the trailing newline, exactly 1 line.

Risk note: `accomplice` endings are a known shape in persona pools; the
defence here is the specific evidence chain (Mara, 2:04→2:07, wrapper behind
kale) rather than a generic "I'm your accomplice" claim. If the coordinator's
blind comparison prefers C1's refusal ending, C1 is already gate-legal at 111
characters and can be swapped by changing one string in `main.ts`/`entry.txt`.
