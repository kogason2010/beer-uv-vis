import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
function study(expression) {
  // Read the same data and functions as the page without running DOM setup.
  const context = { document: { addEventListener() {} } };
  return runInNewContext(read("../study.js") + "\n" + expression, context);
}

test("A622 keeps reported values separate from calculations and flags the filtered sample", () => {
  const { samples, screenColor } = study("({ samples, screenColor })");
  const results = Array.from(samples, s => screenColor(s.a430, s.a700));
  assert.deepEqual(results.map(r => r.passes), [true, true, true, false]);
  assert.equal(results[3].limit.toFixed(6), "0.042042");
  assert.equal(results[3].ratio.toFixed(2), "4.73");
  assert.equal(results[3].srm.toFixed(2), "13.69");
  assert.equal(results[3].ebc.toFixed(2), "26.97");
  assert.equal(samples[3].ebc, 27);
  assert.equal(samples[2].bu, 57.5);
  assert.equal((samples[2].a275 * 50).toFixed(2), "57.30");
  assert.equal(screenColor(1, 0.039).passes, true);
  assert.equal(screenColor(1, 0.039001).passes, false);
  for (const pair of [[0, 0], [-1, 0], [1, -1], [NaN, 0], [1, Infinity]]) {
    assert.equal(screenColor(...pair), null);
  }
});

test("Reported values, transmittances and IBU calculations remain distinct", () => {
  const { samples, transmittance, bitterness } = study("({ samples, transmittance, bitterness })");
  assert.equal(transmittance(0), 100);
  assert.equal(transmittance(1), 10);
  assert.equal(transmittance(samples[3].a430).toFixed(2), "8.36");
  assert.equal(transmittance(samples[2].a430).toFixed(2), "18.84");
  assert.equal(bitterness(0), 0);
  assert.equal(bitterness(samples[2].a275).toFixed(2), "57.30");
  assert.equal(samples[2].bu, 57.5);
});


test("The study has five chapters and every runtime asset lives in this repository", () => {
  const html = read("../index.html");
  assert.equal((html.match(/<section data-label=/g) || []).length, 5);
  const assets = [...html.matchAll(/<(?:script|img|link (?!rel="canonical"))[^>]*?(?:src|href)="([^"]+)"/g)];
  assert.ok(assets.length >= 6);
  for (const [, src] of assets) {
    assert.doesNotMatch(src, /^(?:https?:|\/|\.\.)/);
    assert.ok(read("../" + src).length);
  }
});
