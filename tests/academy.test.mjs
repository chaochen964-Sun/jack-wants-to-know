import assert from "node:assert/strict";
import test from "node:test";
import { academySearch, academySources, lessons } from "../public/academy.js";

test("all lessons have a complete exercise, source, two-way glossary and working links", () => {
  assert.equal(lessons.length, 19);
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
  for (const l of lessons) {
    assert.ok(
      l.intro &&
        l.steps.length >= 3 &&
        l.terms.every((t) => t.length === 3) &&
        l.myth,
    );
    assert.equal(l.quiz[1].length, 3);
    assert.ok(l.quiz[1][l.quiz[2]] && l.quiz[3]);
    assert.ok(l.related.every((id) => lessons.some((x) => x.id === id)));
    assert.ok(
      l.refs.length &&
        l.refs.every((key) => academySources[key]?.[1].startsWith("https://")),
    );
    const [, , min, max, step] = l.lab;
    for (let i = 0; i <= Math.round((max - min) / step); i++)
      assert.doesNotMatch(l.calc(min + i * step), /NaN|Infinity|undefined/);
  }
});

test("case-insensitive full text finds both terminology and lesson body", () => {
  assert.equal(academySearch("eps")[0].id, "statements");
  assert.ok(academySearch("客户 货款").some((l) => l.id === "statements"));
  assert.ok(academySearch("NASDAQ虚构词").length === 0);
  assert.equal(academySearch("").length, 19);
});

test("examples handle timezone changes, losses and zero denominators", () => {
  const byId = (id) => lessons.find((l) => l.id === id);
  assert.match(byId("hours").calc(1), /16.*00:30/);
  assert.match(byId("hours").calc(7), /15.*23:30/);
  assert.match(byId("fx").calc(1), /640.5/);
  assert.match(byId("valuation").calc(0), /无法计算/);
  assert.match(byId("leverage").calc(60), /-200/);
  assert.match(byId("options").calc(102), /-2/);
  assert.match(byId("orders").calc(5), /50.4/);
});

test("derivatives and macro lessons compute the worked examples", () => {
  const byId = (id) => lessons.find((l) => l.id === id);
  assert.match(byId("futures").calc(76), /-4,000.*-50%/);
  assert.match(byId("liquidation").calc(10), /9\.5%/);
  assert.match(byId("perpetuals").calc(0.1), /30 美元/);
  assert.match(byId("leveraged-etf").calc(10), /93\.33/);
  assert.match(byId("leveraged-etf").calc(0), /100/);
  assert.match(byId("rates-stocks").calc(6), /83\.33/);
  assert.match(byId("commodities-asx").calc(92), /180 亿/);
});
