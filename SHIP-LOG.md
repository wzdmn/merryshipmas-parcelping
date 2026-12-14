# Ship Log — ParcelPing

Merry Shipmas (NERDCONF), Open build. Scoring: 40% Move / 20% Works / 20% Users / 20% Craft, plus the 2/2/1 peer-feedback gate (give 2 peer reviews, receive 2, ship 1 feedback-driven update) before Sat Dec 19, 23:59 PT (= Sun Dec 20, 07:59 UTC = Dec 20, 15:59 Beijing time).

## v1 — Dec 14, 2026
- Tracking-ID diagnosis for 4 exception types (customs hold, address problem, transit delay, damage) over labelled synthetic sample parcels.
- Step-by-step fix wizard + documents/evidence checklist per exception type.
- Revised ETA recalculation; bilingual (EN/中文) carrier/seller message generator; stable reference code.
- Unknown IDs get an honest "not in the sample set" + symptom-picker fallback instead of an invented result.
- Zero login, single static `index.html`, mobile layout.
- 14 offline tests passing (`node tests/test.js`); local HTTP 200 verified.

## v2 — Dec 14, 2026 (same-day iteration)
- Address-correction form with field-level validation; finishing an address exception now requires a valid address.
- Wizard progress persisted on-device (`localStorage`) per parcel.
- Feedback capture section (clarity rating, what worked, where they hesitated) stored locally with JSON export — the collection point for peer/user feedback.
- 2/2/1 peer-gate tracker on the page (builder checklist, persisted locally).
- Copy-to-clipboard for both message drafts; resolution status gating.

## Feedback-driven update (required for the gate) — PENDING real peer feedback
- [ ] Receive peer review #1: _name / date / main friction_
- [ ] Receive peer review #2: _name / date / main friction_
- [ ] Give peer review #1 / #2 (45s+ live test each): _project names_
- [ ] Ship v3 addressing the top friction, note what changed here with date.

## Lessons so far
- The honest unknown-ID path matters more than fake coverage: judges and users trust a tool that says "not a sample, tell me the symptom" over one that fabricates a status.
- One-tap samples beat a blank form: the whole diagnosis is reachable in one click, inside the 15-second first-screen budget.
