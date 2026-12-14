// Offline tests: extract pure logic from index.html and exercise it. Run: node tests/test.js
const fs = require("fs"), assert = require("assert"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const logic = html.split("/*__LOGIC_START__*/")[1].split("/*__LOGIC_END__*/")[0];
const api = new Function(logic + ";return {EXCEPTIONS,PARCELS,normalizeId,diagnose,validateAddress,recalcEta,makeReference,supportScript,progressPct}")();
let pass = 0; const t = (name, fn) => { fn(); pass++; console.log("PASS", name); };

t("4 sample parcels, 4 exception types", () => {
  assert.strictEqual(Object.keys(api.PARCELS).length, 4);
  assert.deepStrictEqual(Object.keys(api.EXCEPTIONS).sort(), ["address", "customs", "damage", "delay"]);
});
t("diagnose customs sample (case/space-insensitive)", () => {
  const r = api.diagnose(" pp-customs-1042 ", ""); assert.strictEqual(r.type, "customs"); assert.ok(r.scans.length >= 3);
});
t("diagnose address/delay/damage samples", () => {
  assert.strictEqual(api.diagnose("PP-ADDR-2210").type, "address");
  assert.strictEqual(api.diagnose("PP-DELAY-3377").type, "delay");
  assert.strictEqual(api.diagnose("PP-DAMAGE-4090").type, "damage");
});
t("unknown ID without symptom -> honest error, no invented parcel", () => {
  assert.ok(api.diagnose("XX-999").error.includes("not in the synthetic sample set"));
});
t("unknown ID with symptom -> symptom diagnosis, labelled non-sample", () => {
  const r = api.diagnose("XX-999", "damage"); assert.strictEqual(r.type, "damage"); assert.strictEqual(r.sample, false);
});
t("empty ID -> error", () => assert.ok(api.diagnose("  ").error));
t("valid address passes", () => {
  assert.strictEqual(api.validateAddress({name:"Li Wei",street:"88 Nanjing Road Apt 1204",city:"Shanghai",postal:"200001",country:"China",phone:"+86 138 0000 0000"}).valid, true);
});
t("bad address reports field errors", () => {
  const v = api.validateAddress({name:"",street:"x",city:"",postal:"!",country:"",phone:"abc"});
  assert.strictEqual(v.valid, false); assert.ok(Object.keys(v.errors).length >= 5);
});
t("ETA recalc: base + delay, clamped at 14", () => {
  assert.strictEqual(api.recalcEta("customs", 0, "2026-12-14T00:00:00").days, 6);
  assert.strictEqual(api.recalcEta("customs", 3, "2026-12-14T00:00:00").date, "2026-12-23");
  assert.strictEqual(api.recalcEta("address", 99, "2026-12-14T00:00:00").days, 17);
});
t("reference code stable + type-sensitive", () => {
  assert.strictEqual(api.makeReference("PP-CUSTOMS-1042", "customs"), api.makeReference("pp-customs-1042", "customs"));
  assert.notStrictEqual(api.makeReference("PP-CUSTOMS-1042", "customs"), api.makeReference("PP-CUSTOMS-1042", "delay"));
  assert.ok(/^PP-[0-9A-Z]{6}$/.test(api.makeReference("PP-CUSTOMS-1042", "customs")));
});
t("bilingual scripts contain id, ref, exception", () => {
  const o = {id:"PP-CUSTOMS-1042", type:"customs", ref:"PP-ABC123", name:"Li Wei", order:"ORD-1"};
  const en = api.supportScript("en", o), zh = api.supportScript("zh", o);
  assert.ok(en.includes("PP-CUSTOMS-1042") && en.includes("Customs hold") && en.includes("ORD-1"));
  assert.ok(zh.includes("海关") && zh.includes("PP-ABC123"));
});
t("every exception has steps + docs + risk", () => {
  for (const e of Object.values(api.EXCEPTIONS)) { assert.ok(e.steps.length >= 4 && e.docs.length >= 3 && e.risk.length > 20); }
});
t("progress pct", () => { assert.strictEqual(api.progressPct(1, 4), 25); assert.strictEqual(api.progressPct(0, 0), 0); });
t("page: zero login, synthetic label, mobile viewport, feedback export", () => {
  assert.ok(html.includes("synthetic sample data") && html.includes('name="viewport"'));
  assert.ok(!/type="password"/.test(html));
  assert.ok(html.includes("localStorage") && html.includes("parcelping-feedback.json"));
  assert.ok(html.includes("2/2/1 peer-feedback gate"));
});
console.log(`\n${pass} tests passed, 0 failed`);
