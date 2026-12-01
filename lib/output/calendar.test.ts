import assert from "node:assert/strict";
import test from "node:test";

import {
  buildCalendarData,
  daysBetween,
  festivalsOn,
  holidayOn,
  nextFestival,
  nextHoliday,
  toCalendarPayload,
} from "./calendar";

test("lunar festivals resolve to their Gregorian dates", () => {
  const data = buildCalendarData(2026);
  assert.deepEqual(festivalsOn(data, "2026-02-16", "zh"), ["除夕"]);
  assert.deepEqual(festivalsOn(data, "2026-02-17", "zh"), ["春节"]);
  assert.deepEqual(festivalsOn(data, "2026-09-25", "zh"), ["中秋节"]);
  assert.deepEqual(festivalsOn(data, "2027-02-06", "zh"), ["春节"]);
});

test("fixed and movable festivals are generated for every covered year", () => {
  const data = buildCalendarData(2026);
  assert.deepEqual(festivalsOn(data, "2026-01-01", "zh"), ["元旦"]);
  assert.deepEqual(festivalsOn(data, "2026-05-10", "zh"), ["母亲节"]);
  assert.deepEqual(festivalsOn(data, "2026-06-21", "zh"), ["父亲节"]);
  assert.deepEqual(festivalsOn(data, "2026-11-26", "zh"), ["感恩节"]);
  assert.deepEqual(festivalsOn(data, "2026-04-05", "zh"), ["清明节"]);
});

test("statutory holiday ranges follow the State Council notices", () => {
  const data = buildCalendarData(2026);

  const nationalDay = holidayOn(data, "2026-10-04");
  assert.equal(nationalDay?.name.zh, "国庆节");
  assert.equal(nationalDay?.start, "2026-10-01");
  assert.equal(nationalDay?.end, "2026-10-07");

  assert.equal(holidayOn(data, "2026-02-23")?.name.zh, "春节");
  assert.equal(holidayOn(data, "2026-02-24"), null);

  const spring2027 = data.holidays.find((h) => h.start === "2027-02-05");
  assert.equal(spring2027?.end, "2027-02-13");
  const midAutumn2027 = data.holidays.find((h) => h.start === "2027-09-15");
  assert.equal(midAutumn2027?.end, "2027-09-15");
});

test("the next festival and holiday are counted from the report date", () => {
  const data = buildCalendarData(2026);

  const festival = nextFestival(data, "2026-11-30", "zh");
  assert.equal(festival?.date, "2026-12-24");
  assert.deepEqual(festival?.names, ["平安夜"]);
  assert.equal(festival?.days, 24);

  const holiday = nextHoliday(data, "2026-11-30", "zh");
  assert.equal(holiday?.start, "2027-01-01");
  assert.equal(holiday?.name, "元旦");
  assert.equal(holiday?.days, 32);
});

test("a festival day is not its own next festival", () => {
  const data = buildCalendarData(2026);
  assert.equal(nextFestival(data, "2026-02-16", "zh")?.date, "2026-02-17");
  assert.equal(nextHoliday(data, "2027-01-01", "zh")?.start, "2027-02-05");
});

test("daysBetween counts whole calendar days across a year boundary", () => {
  assert.equal(daysBetween("2026-12-31", "2027-01-01"), 1);
  assert.equal(daysBetween("2026-11-30", "2027-01-01"), 32);
  assert.equal(daysBetween("2026-02-28", "2026-03-01"), 1);
});

test("payload names follow the requested locale", () => {
  const data = buildCalendarData(2026);
  const payload = toCalendarPayload(data, "en");
  assert.deepEqual(payload.festivals["2026-02-17"], ["Spring Festival"]);
  assert.equal(
    payload.holidays.find((h) => h.start === "2026-10-01")?.name,
    "National Day",
  );
  assert.equal(payload.minYear, 2024);
  assert.equal(payload.maxYear, 2028);
});

test("years without announced holiday ranges expose no holiday spans", () => {
  const data = buildCalendarData(2028);
  assert.equal(data.holidays.some((h) => h.start.startsWith("2028-")), false);
  assert.deepEqual(festivalsOn(data, "2028-01-26", "zh"), ["春节"]);
});
