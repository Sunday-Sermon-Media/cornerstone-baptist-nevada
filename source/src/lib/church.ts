const TZ = "America/Chicago";

export const CHURCH = {
  name: "Cornerstone Baptist Church",
  city: "Nevada, Missouri",
  tagline: "Loves and serves Jesus as Lord and Savior.",
  verse: "The stone that the builders rejected has become the cornerstone.",
  verseRef: "Psalm 118:22",
  addressLine: "427 N. Cedar",
  cityLine: "Nevada, MO 64772",
  mapsQuery: "427 N. Cedar, Nevada, MO 64772",
  phoneDisplay: "(816) 738-6279",
  phoneHref: "tel:+18167386279",
  email: "pastorrickthompson@outlook.com",
  pastor: "Pastor Rick Thompson",
  denomination: "Southern Baptist",
} as const;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CHURCH.mapsQuery)}`;

type Parts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function zonedParts(date: Date): Parts {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  });
  const bag: Record<string, string> = {};
  for (const p of fmt.formatToParts(date)) {
    if (p.type !== "literal") bag[p.type] = p.value;
  }
  return {
    year: Number(bag.year),
    month: Number(bag.month),
    day: Number(bag.day),
    hour: Number(bag.hour),
    minute: Number(bag.minute),
  };
}

function atChicago(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
): Date {
  for (const off of ["-05:00", "-06:00"] as const) {
    const d = new Date(
      `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00${off}`,
    );
    const p = zonedParts(d);
    if (
      p.year === year &&
      p.month === month &&
      p.day === day &&
      p.hour === hour &&
      p.minute === minute
    ) {
      return d;
    }
  }
  return new Date(
    `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00-05:00`,
  );
}

function weekdayOf(year: number, month: number, day: number) {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

function addDays(
  year: number,
  month: number,
  day: number,
  days: number,
): { year: number; month: number; day: number } {
  const dt = new Date(Date.UTC(year, month - 1, day + days));
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  };
}

function nextWeekly(
  weekday: number,
  hour: number,
  minute: number,
  from: Date,
): Date {
  const p = zonedParts(from);
  const todayWd = weekdayOf(p.year, p.month, p.day);
  let add = (weekday - todayWd + 7) % 7;
  if (add === 0) {
    const todayEvent = atChicago(p.year, p.month, p.day, hour, minute);
    if (from.getTime() <= todayEvent.getTime() + 75 * 60 * 1000) {
      return todayEvent;
    }
    add = 7;
  }
  const n = addDays(p.year, p.month, p.day, add);
  return atChicago(n.year, n.month, n.day, hour, minute);
}

function nthWeekdayOfMonth(
  year: number,
  month: number,
  weekday: number,
  nth: number,
  hour: number,
  minute: number,
): Date {
  const firstWd = weekdayOf(year, month, 1);
  const day = 1 + ((weekday - firstWd + 7) % 7) + (nth - 1) * 7;
  return atChicago(year, month, day, hour, minute);
}

function nextNthWeekday(
  weekday: number,
  nth: number,
  hour: number,
  minute: number,
  from: Date,
): Date {
  const p = zonedParts(from);
  let candidate = nthWeekdayOfMonth(
    p.year,
    p.month,
    weekday,
    nth,
    hour,
    minute,
  );
  if (candidate.getTime() + 75 * 60 * 1000 < from.getTime()) {
    const month = p.month === 12 ? 1 : p.month + 1;
    const year = p.month === 12 ? p.year + 1 : p.year;
    candidate = nthWeekdayOfMonth(year, month, weekday, nth, hour, minute);
  }
  return candidate;
}

function mensStudyForMonth(year: number, month: number): Date {
  const womens = nthWeekdayOfMonth(year, month, 4, 3, 18, 30);
  const p = zonedParts(womens);
  const tues = addDays(p.year, p.month, p.day, -2);
  return atChicago(tues.year, tues.month, tues.day, 18, 30);
}

function nextMensStudy(from: Date): Date {
  const p = zonedParts(from);
  let candidate = mensStudyForMonth(p.year, p.month);
  if (candidate.getTime() + 75 * 60 * 1000 < from.getTime()) {
    const month = p.month === 12 ? 1 : p.month + 1;
    const year = p.month === 12 ? p.year + 1 : p.year;
    candidate = mensStudyForMonth(year, month);
  }
  return candidate;
}

function formatLong(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}

function relativeLabel(event: Date, now: Date) {
  const e = zonedParts(event);
  const n = zonedParts(now);
  const diff = Math.round(
    (Date.UTC(e.year, e.month - 1, e.day) - Date.UTC(n.year, n.month - 1, n.day)) /
      86400000,
  );
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff < 7) return "This week";
  if (diff < 14) return "Next week";
  return "Coming up";
}

export type GatheringView = {
  id: string;
  name: string;
  cadence: string;
  timeLabel: string;
  detail: string;
  nextIso: string;
  nextLabel: string;
  relative: string;
};

export function getGatherings(now = new Date()): GatheringView[] {
  const rows: Array<
    Omit<GatheringView, "nextIso" | "nextLabel" | "relative"> & { next: Date }
  > = [
    {
      id: "sunday-school",
      name: "Sunday School",
      cadence: "Every Sunday",
      timeLabel: "9:30 AM",
      detail: "Classes for all ages before worship.",
      next: nextWeekly(0, 9, 30, now),
    },
    {
      id: "worship",
      name: "Sunday Worship",
      cadence: "Every Sunday",
      timeLabel: "10:30 AM",
      detail: "Gather to hear the Word and worship Jesus together.",
      next: nextWeekly(0, 10, 30, now),
    },
    {
      id: "prayer",
      name: "Tuesday Evening Prayer",
      cadence: "Every Tuesday",
      timeLabel: "5:30 PM",
      detail: "A weekly hour to pray for the church, our town, and one another.",
      next: nextWeekly(2, 17, 30, now),
    },
    {
      id: "mens",
      name: "Men's Bible Study",
      cadence: "Tuesday before Women's Bible Study",
      timeLabel: "6:30 PM",
      detail: "Men meet the Tuesday before the third Thursday each month.",
      next: nextMensStudy(now),
    },
    {
      id: "womens",
      name: "Women's Bible Study",
      cadence: "Third Thursday each month",
      timeLabel: "6:30 PM",
      detail: "Women of the church open Scripture together once a month.",
      next: nextNthWeekday(4, 3, 18, 30, now),
    },
    {
      id: "outreach",
      name: "Community Outreach",
      cadence: "Second Saturday each month",
      timeLabel: "11:15 AM",
      detail: "Meet at the food pantry to serve Nevada together.",
      next: nextNthWeekday(6, 2, 11, 15, now),
    },
  ];

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    cadence: row.cadence,
    timeLabel: row.timeLabel,
    detail: row.detail,
    nextIso: row.next.toISOString(),
    nextLabel: formatLong(row.next),
    relative: relativeLabel(row.next, now),
  }));
}

export function getNextGathering(now = new Date()): GatheringView {
  const list = getGatherings(now);
  return list.reduce((soonest, item) =>
    item.nextIso < soonest.nextIso ? item : soonest,
  );
}

export function formatServiceDate(isoDate: string) {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
