# SUBMIT — Merry Shipmas (NERDCONF) · Open build

Verified against https://merryshipmas.com/challenges on Dec 14, 2026.

## Honest prize structure (read before submitting)

- **Main challenge chosen: Open build.** Its own prize is a **symbolic $5 coffee** (outside the $10,000 pool, no cash wire). It is *not* a $1,500/$1,000 cash track like Linq / Fetch.ai — those need a real iMessage number + iPhone video, or an ASI:One/Agentverse agent, which this solo build does not have.
- Open build entries **also compete for global awards**: People's Choice $500 (voted inside ASI:One, Dec 20–23 UTC), Community Cup $400/$300/$100 (top-3 community-partner rankings — depends on picking a community), Judge's Prize $500, Founder Institute mentorship ($1,500 value, non-cash), First Dollar badge. Local Winner $200 requires check-in at one of 5 IRL hubs — not applicable from China.
- Total event pool: $10,000 = $7,000 cash across 15 spots + $3,000 non-cash credits/mentorship across 3 spots (+ $5 coffee).
- Scoring: **40% Move / 20% Works / 20% Users / 20% Craft.**
- **2/2/1 peer-feedback gate (hard gate, blocks submission):** *give* 2 concrete peer reviews (45s+ live testing each), *receive* 2 peer reviews on your live build, and *ship 1 feedback-driven update* — all before **Sat Dec 19, 23:59 PT = Sun Dec 20, 07:59 UTC = Dec 20, 15:59 Beijing time**.
- Required proof for Open build: live public HTTPS URL returning HTTP 200 with zero forced login wall, plus launch proof, new-this-week proof, and a short note on what you learned. No GitHub repo is required for Open build (only Nebius Power-Up requires one); this repo exists anyway as launch proof.
- No Power-Ups stacked (Nebius needs an API key + live model telemetry; Shelled AI needs building in Shelled). Do not tick either.

## English submission copy (paste-ready)

**Project name:** ParcelPing — Cross-Border Parcel Exception Resolver

**One-liner:** Your cross-border parcel is stuck — ParcelPing tells you why and walks you through fixing it in 15 seconds, no login.

**Description:**
Cross-border shoppers and small sellers lose days when a parcel hits an "exception" scan — customs hold, bad address, silent delay, damage — with no idea what to do next. ParcelPing turns that scan into action: enter a tracking ID (or tap a sample) and get a plain-language diagnosis with the risk of ignoring it, an ordered fix-it checklist with the exact documents to gather, a revised delivery estimate, a validated address-correction form, and a ready-to-send support message in English and Chinese with a stable reference code.

Built as a single static page: zero login wall, mobile-first, everything runs locally in the browser. Sample parcels are clearly labelled synthetic demo data — the workflow, checklists and message drafts are the real product, and unknown IDs get an honest "not a sample, tell me the symptom" path instead of a fabricated status. v1 shipped Dec 14; v2 the same day added address validation, on-device progress saving, and a feedback capture + export section used for peer testing. 14 offline tests cover diagnosis, validation, ETA, reference codes and the bilingual generator.

**30-second judge walkthrough:** Open the live URL (no login) → tap `PP-CUSTOMS-1042` → read the diagnosis and scan history → tick two fix-it steps and watch progress save → drag the ETA slider → generate the EN + 中文 message and copy it. Then try `PP-ADDR-2210` and validate a corrected address.

**What I learned:** An honest unknown-ID path builds more trust than fake coverage, and one-tap samples beat a blank form — the full diagnosis has to be reachable inside the first 15 seconds.

**Links to fill in:**
- Live URL: `https://wzdmn.github.io/merryshipmas-parcelping/` (after enabling GitHub Pages — verify HTTP 200 in incognito, mobile + desktop)
- Repo: `https://github.com/wzdmn/merryshipmas-parcelping`
- Main challenge: Open build · Power-Ups: none

## Screenshot checklist (capture from the live URL)

Automated screenshots were not possible in the build environment (headless Chromium blocked by policy) — capture these manually, desktop + one mobile:

1. Home / first screen with sample chips (shows zero login + synthetic-data label).
2. Customs diagnosis result (exception, lane, reference code, scan timeline).
3. Fix-it wizard mid-progress + documents checklist + revised ETA.
4. Generated EN + 中文 support messages.
5. Mobile view of the diagnosis (390px wide).
6. Feedback section (shows peer-feedback collection).

## 用户待办 (human steps — cannot be done by the agent)

1. **开启 GitHub Pages 拿 live URL**: repo `wzdmn/merryshipmas-parcelping` → Settings → Pages → Deploy from branch `main` / root → 等 1–2 分钟，隐身窗口验证 `https://wzdmn.github.io/merryshipmas-parcelping/` 返回 200、手机可开。把 live URL 填回上面 Links。
2. **登记项目**: 在 Luma 活动页确认报名，并在 app.merryshipmas.com（官方页称 login 恢复后）注册项目、粘贴 live URL、选 Main Challenge = Open build、Power-Ups 不勾。留意官方页提到的 `/u.js` 用户计数 snippet（/ms/build）——拿到后贴到 `index.html` 的 `</body>` 前再推送（当前版本未含，不要编造）。
3. **完成 2/2/1 peer gate（截止前硬门槛）**: ① 给另外 2 个参赛项目各做 45 秒以上真实试用并写具体反馈；② 找 2 名真实同行/用户试用 ParcelPing live URL，反馈可记在页面底部反馈区并导出 JSON；③ 根据反馈做 1 次改进（v3），更新 SHIP-LOG.md 并推送。页面底部有 gate tracker 可勾选。
4. **截图**: 按上面清单从 live URL 截 6 张（桌面+手机），提交时上传。
5. **提交**: 北京时间 **2026-12-20 15:59**（Dec 19 23:59 PT）前在 app.merryshipmas.com 完成提交；People's Choice 投票 Dec 20–23 UTC 在 ASI:One 内进行，可分享拉票但每账号 3 票、不能投自己。
6. 不要声称用了 Nebius/Shelled、不要把合成数据说成真实承运商数据；奖金到账需本人账号/收款信息，agent 不代收。
