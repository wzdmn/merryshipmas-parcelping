# ParcelPing — Cross-Border Parcel Exception Resolver

A zero-login web tool that turns a vague cross-border parcel "exception" scan into a clear diagnosis and a step-by-step fix.

**Try it in 15 seconds:** open the live page, tap a sample parcel (e.g. `PP-CUSTOMS-1042`), and you get:

1. **Diagnosis** — customs hold / address problem / transit delay / damage, with what happened, the risk of ignoring it, and the (synthetic) scan history.
2. **Fix-it wizard** — ordered steps + a documents/evidence checklist, with progress saved on-device.
3. **Revised ETA** — recalculated from the exception type and how many extra days before you can act.
4. **Address correction** — locally validated form (required to finish an address exception).
5. **Bilingual support message** — ready-to-copy English + 中文 drafts for the carrier/seller, with a stable reference code.
6. **Feedback capture** — peer/user feedback saved in `localStorage` with one-click JSON export, plus a 2/2/1 peer-feedback gate tracker for the builder.

## Honest scope

- Sample parcels are **synthetic demo data**, labelled as such on the page. ParcelPing does not connect to any real carrier and cannot change a real shipment.
- If you enter a non-sample ID, it says so and asks what the last scan says instead of inventing a parcel.
- ETAs are illustrative estimates, not carrier commitments.
- Nothing leaves the browser: no account, no server, no tracking.

## Run / deploy

Single static file — no build step.

```bash
python3 -m http.server 8000   # then open http://127.0.0.1:8000/
```

Deploy by enabling GitHub Pages on this repo (Settings → Pages → deploy from `main`, root), or drop `index.html` on any static host. The result is the public HTTPS live URL with zero login wall.

## Tests

```bash
node tests/test.js   # 14 tests, offline
```

Tests extract the pure logic from `index.html` and cover: all 4 sample diagnoses, unknown-ID honesty, symptom fallback, address validation (pass + field errors), ETA recalculation and clamping, reference-code stability, bilingual script contents, and page invariants (no password field, synthetic-data label, mobile viewport, feedback export).

## Built for

Merry Shipmas (NERDCONF) global build sprint, Dec 12–19, 2026 — **Open build** main challenge. See `SHIP-LOG.md` for v1 → v2 iteration and `SUBMIT.md` for the submission draft and remaining human steps.
