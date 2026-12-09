import test from "node:test";
import assert from "node:assert/strict";
import { usSession, clockText } from "../public/clocks.js";

test("双时钟：布里斯班和美东时间", () => {
  const c = clockText(new Date("2026-12-09T05:15:00Z"));
  assert.equal(c.bne, "15:15 周三");
  assert.equal(c.ny, "00:15 周三");
});

test("美股时段：盘前、交易中、盘后、休市", () => {
  assert.equal(usSession(new Date("2026-12-09T05:15:00Z")).label, "休市");
  assert.equal(usSession(new Date("2026-12-09T12:00:00Z")).label, "盘前");
  const open = usSession(new Date("2026-12-09T15:00:00Z"));
  assert.equal(open.label, "交易中");
  assert.equal(open.note, "6小时后收盘");
  assert.equal(usSession(new Date("2026-12-09T22:00:00Z")).label, "盘后");
  assert.equal(usSession(new Date("2026-12-12T15:00:00Z")).label, "周末休市");
  assert.equal(usSession(new Date("2026-12-25T15:00:00Z")).label, "假日休市");
  assert.equal(usSession(new Date("2026-12-24T18:30:00Z")).label, "盘后"); // 平安夜 13:00 收盘
  // 夏令时：2027-07-01 美东 09:30 = 13:30Z
  assert.equal(usSession(new Date("2027-07-01T13:30:00Z")).label, "交易中");
});
