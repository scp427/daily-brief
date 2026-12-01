/**
 * Festival and statutory-holiday data behind the report's date calendar.
 *
 * The report is a self-contained static file, so the lookup tables live here
 * and are serialized into the page. Lunar festival dates and State Council
 * holiday ranges are fixed facts per year; extend the tables when covering a
 * new year. `CALENDAR_MIN_YEAR`..`CALENDAR_MAX_YEAR` bounds what the calendar
 * can show — outside it the summary reports "no data" instead of guessing.
 */

import type { Locale } from "../categories";

export interface LocalizedName {
  zh: string;
  en: string;
}

export interface HolidaySpan {
  start: string;
  end: string;
  name: LocalizedName;
}

export interface CalendarData {
  festivals: Record<string, LocalizedName[]>;
  holidays: HolidaySpan[];
  minYear: number;
  maxYear: number;
}

export interface CalendarPayload {
  festivals: Record<string, string[]>;
  holidays: Array<{ start: string; end: string; name: string }>;
  minYear: number;
  maxYear: number;
}

const CALENDAR_MIN_YEAR = 2024;
const CALENDAR_MAX_YEAR = 2028;

const NAMES = {
  newYear: { zh: "元旦", en: "New Year's Day" },
  valentines: { zh: "情人节", en: "Valentine's Day" },
  womensDay: { zh: "妇女节", en: "International Women's Day" },
  arborDay: { zh: "植树节", en: "Arbor Day" },
  foolsDay: { zh: "愚人节", en: "April Fools' Day" },
  labourDay: { zh: "劳动节", en: "Labour Day" },
  youthDay: { zh: "青年节", en: "Youth Day" },
  childrensDay: { zh: "儿童节", en: "Children's Day" },
  teachersDay: { zh: "教师节", en: "Teachers' Day" },
  nationalDay: { zh: "国庆节", en: "National Day" },
  halloween: { zh: "万圣夜", en: "Halloween" },
  christmasEve: { zh: "平安夜", en: "Christmas Eve" },
  christmas: { zh: "圣诞节", en: "Christmas" },
  mothersDay: { zh: "母亲节", en: "Mother's Day" },
  fathersDay: { zh: "父亲节", en: "Father's Day" },
  thanksgiving: { zh: "感恩节", en: "Thanksgiving" },
  qingming: { zh: "清明节", en: "Qingming Festival" },
  chuxi: { zh: "除夕", en: "Lunar New Year's Eve" },
  springFestival: { zh: "春节", en: "Spring Festival" },
  lantern: { zh: "元宵节", en: "Lantern Festival" },
  dragonBoat: { zh: "端午节", en: "Dragon Boat Festival" },
  qixi: { zh: "七夕节", en: "Qixi Festival" },
  midAutumn: { zh: "中秋节", en: "Mid-Autumn Festival" },
  doubleNinth: { zh: "重阳节", en: "Double Ninth Festival" },
  laba: { zh: "腊八节", en: "Laba Festival" },
  nationalMidAutumn: {
    zh: "国庆节、中秋节",
    en: "National Day & Mid-Autumn Festival",
  },
} as const;

const FIXED_FESTIVALS: Array<{ month: number; day: number; name: LocalizedName }> = [
  { month: 1, day: 1, name: NAMES.newYear },
  { month: 2, day: 14, name: NAMES.valentines },
  { month: 3, day: 8, name: NAMES.womensDay },
  { month: 3, day: 12, name: NAMES.arborDay },
  { month: 4, day: 1, name: NAMES.foolsDay },
  { month: 5, day: 1, name: NAMES.labourDay },
  { month: 5, day: 4, name: NAMES.youthDay },
  { month: 6, day: 1, name: NAMES.childrensDay },
  { month: 9, day: 10, name: NAMES.teachersDay },
  { month: 10, day: 1, name: NAMES.nationalDay },
  { month: 10, day: 31, name: NAMES.halloween },
  { month: 12, day: 24, name: NAMES.christmasEve },
  { month: 12, day: 25, name: NAMES.christmas },
];

/** Lunar holidays resolved to Gregorian dates (China Standard Time). */
const LUNAR_FESTIVALS: Array<{ date: string; name: LocalizedName }> = [
  { date: "2024-01-18", name: NAMES.laba },
  { date: "2024-02-09", name: NAMES.chuxi },
  { date: "2024-02-10", name: NAMES.springFestival },
  { date: "2024-02-24", name: NAMES.lantern },
  { date: "2024-06-10", name: NAMES.dragonBoat },
  { date: "2024-08-10", name: NAMES.qixi },
  { date: "2024-09-17", name: NAMES.midAutumn },
  { date: "2024-10-11", name: NAMES.doubleNinth },
  { date: "2025-01-07", name: NAMES.laba },
  { date: "2025-01-28", name: NAMES.chuxi },
  { date: "2025-01-29", name: NAMES.springFestival },
  { date: "2025-02-12", name: NAMES.lantern },
  { date: "2025-05-31", name: NAMES.dragonBoat },
  { date: "2025-08-29", name: NAMES.qixi },
  { date: "2025-10-06", name: NAMES.midAutumn },
  { date: "2025-10-29", name: NAMES.doubleNinth },
  { date: "2026-01-26", name: NAMES.laba },
  { date: "2026-02-16", name: NAMES.chuxi },
  { date: "2026-02-17", name: NAMES.springFestival },
  { date: "2026-03-03", name: NAMES.lantern },
  { date: "2026-06-19", name: NAMES.dragonBoat },
  { date: "2026-08-19", name: NAMES.qixi },
  { date: "2026-09-25", name: NAMES.midAutumn },
  { date: "2026-10-18", name: NAMES.doubleNinth },
  { date: "2027-01-15", name: NAMES.laba },
  { date: "2027-02-05", name: NAMES.chuxi },
  { date: "2027-02-06", name: NAMES.springFestival },
  { date: "2027-02-20", name: NAMES.lantern },
  { date: "2027-06-09", name: NAMES.dragonBoat },
  { date: "2027-08-08", name: NAMES.qixi },
  { date: "2027-09-15", name: NAMES.midAutumn },
  { date: "2027-10-08", name: NAMES.doubleNinth },
  { date: "2028-01-04", name: NAMES.laba },
  { date: "2028-01-25", name: NAMES.chuxi },
  { date: "2028-01-26", name: NAMES.springFestival },
  { date: "2028-02-09", name: NAMES.lantern },
  { date: "2028-05-28", name: NAMES.dragonBoat },
  { date: "2028-08-26", name: NAMES.qixi },
  { date: "2028-10-03", name: NAMES.midAutumn },
  { date: "2028-10-26", name: NAMES.doubleNinth },
];

const QINGMING_DATES: Record<number, string> = {
  2024: "2024-04-04",
  2025: "2025-04-04",
  2026: "2026-04-05",
  2027: "2027-04-05",
  2028: "2028-04-04",
};

/** State Council holiday ranges, including adjusted days off. */
const HOLIDAYS: HolidaySpan[] = [
  { start: "2024-01-01", end: "2024-01-01", name: NAMES.newYear },
  { start: "2024-02-10", end: "2024-02-17", name: NAMES.springFestival },
  { start: "2024-04-04", end: "2024-04-06", name: NAMES.qingming },
  { start: "2024-05-01", end: "2024-05-05", name: NAMES.labourDay },
  { start: "2024-06-10", end: "2024-06-10", name: NAMES.dragonBoat },
  { start: "2024-09-15", end: "2024-09-17", name: NAMES.midAutumn },
  { start: "2024-10-01", end: "2024-10-07", name: NAMES.nationalDay },
  { start: "2025-01-01", end: "2025-01-01", name: NAMES.newYear },
  { start: "2025-01-28", end: "2025-02-04", name: NAMES.springFestival },
  { start: "2025-04-04", end: "2025-04-06", name: NAMES.qingming },
  { start: "2025-05-01", end: "2025-05-05", name: NAMES.labourDay },
  { start: "2025-05-31", end: "2025-06-02", name: NAMES.dragonBoat },
  { start: "2025-10-01", end: "2025-10-08", name: NAMES.nationalMidAutumn },
  { start: "2026-01-01", end: "2026-01-03", name: NAMES.newYear },
  { start: "2026-02-15", end: "2026-02-23", name: NAMES.springFestival },
  { start: "2026-04-04", end: "2026-04-06", name: NAMES.qingming },
  { start: "2026-05-01", end: "2026-05-05", name: NAMES.labourDay },
  { start: "2026-06-19", end: "2026-06-21", name: NAMES.dragonBoat },
  { start: "2026-09-25", end: "2026-09-27", name: NAMES.midAutumn },
  { start: "2026-10-01", end: "2026-10-07", name: NAMES.nationalDay },
  { start: "2027-01-01", end: "2027-01-03", name: NAMES.newYear },
  { start: "2027-02-05", end: "2027-02-13", name: NAMES.springFestival },
  { start: "2027-04-03", end: "2027-04-05", name: NAMES.qingming },
  { start: "2027-05-01", end: "2027-05-05", name: NAMES.labourDay },
  { start: "2027-06-09", end: "2027-06-09", name: NAMES.dragonBoat },
  { start: "2027-09-15", end: "2027-09-15", name: NAMES.midAutumn },
  { start: "2027-10-01", end: "2027-10-07", name: NAMES.nationalDay },
];

function iso(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function addFestival(
  map: Record<string, LocalizedName[]>,
  date: string,
  name: LocalizedName,
): void {
  const existing = map[date];
  if (existing) existing.push(name);
  else map[date] = [name];
}

function nthWeekdayOfMonth(
  year: number,
  month: number,
  weekday: number,
  nth: number,
): number {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  return 1 + ((weekday - first + 7) % 7) + (nth - 1) * 7;
}

function fixedFestivalsForYear(year: number): Record<string, LocalizedName[]> {
  const map: Record<string, LocalizedName[]> = {};
  for (const festival of FIXED_FESTIVALS) {
    addFestival(map, iso(year, festival.month, festival.day), festival.name);
  }
  addFestival(map, iso(year, 5, nthWeekdayOfMonth(year, 5, 0, 2)), NAMES.mothersDay);
  addFestival(map, iso(year, 6, nthWeekdayOfMonth(year, 6, 0, 3)), NAMES.fathersDay);
  addFestival(map, iso(year, 11, nthWeekdayOfMonth(year, 11, 4, 4)), NAMES.thanksgiving);
  const qingming = QINGMING_DATES[year];
  if (qingming) addFestival(map, qingming, NAMES.qingming);
  return map;
}

export function daysBetween(from: string, to: string): number {
  const [fy, fm, fd] = from.split("-").map(Number);
  const [ty, tm, td] = to.split("-").map(Number);
  return Math.round(
    (Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000,
  );
}

export function buildCalendarData(baseYear: number): CalendarData {
  const minYear = Math.max(CALENDAR_MIN_YEAR, baseYear - 2);
  const maxYear = Math.max(
    minYear,
    Math.min(CALENDAR_MAX_YEAR, baseYear + 2),
  );

  const festivals: Record<string, LocalizedName[]> = {};
  for (let year = minYear; year <= maxYear; year++) {
    for (const [date, names] of Object.entries(fixedFestivalsForYear(year))) {
      for (const name of names) addFestival(festivals, date, name);
    }
  }
  for (const festival of LUNAR_FESTIVALS) {
    const year = Number(festival.date.slice(0, 4));
    if (year >= minYear && year <= maxYear) {
      addFestival(festivals, festival.date, festival.name);
    }
  }

  return {
    festivals,
    holidays: HOLIDAYS.filter((holiday) => {
      const startYear = Number(holiday.start.slice(0, 4));
      const endYear = Number(holiday.end.slice(0, 4));
      return startYear >= minYear && endYear <= maxYear;
    }),
    minYear,
    maxYear,
  };
}

export function toCalendarPayload(
  data: CalendarData,
  locale: Locale,
): CalendarPayload {
  const festivals: Record<string, string[]> = {};
  for (const [date, names] of Object.entries(data.festivals)) {
    festivals[date] = names.map((name) => name[locale]);
  }
  return {
    festivals,
    holidays: data.holidays.map((holiday) => ({
      start: holiday.start,
      end: holiday.end,
      name: holiday.name[locale],
    })),
    minYear: data.minYear,
    maxYear: data.maxYear,
  };
}

export function festivalsOn(
  data: CalendarData,
  date: string,
  locale: Locale,
): string[] {
  return (data.festivals[date] ?? []).map((name) => name[locale]);
}

export function holidayOn(data: CalendarData, date: string): HolidaySpan | null {
  return (
    data.holidays.find(
      (holiday) => holiday.start <= date && date <= holiday.end,
    ) ?? null
  );
}

export interface NextFestival {
  date: string;
  names: string[];
  days: number;
}

export function nextFestival(
  data: CalendarData,
  date: string,
  locale: Locale,
): NextFestival | null {
  const next = Object.keys(data.festivals)
    .filter((candidate) => candidate > date)
    .sort()[0];
  if (!next) return null;
  return {
    date: next,
    names: festivalsOn(data, next, locale),
    days: daysBetween(date, next),
  };
}

export interface NextHoliday {
  start: string;
  end: string;
  name: string;
  days: number;
}

export function nextHoliday(
  data: CalendarData,
  date: string,
  locale: Locale,
): NextHoliday | null {
  const next = data.holidays
    .filter((holiday) => holiday.start > date)
    .sort((a, b) => a.start.localeCompare(b.start))[0];
  if (!next) return null;
  return {
    start: next.start,
    end: next.end,
    name: next.name[locale],
    days: daysBetween(date, next.start),
  };
}
