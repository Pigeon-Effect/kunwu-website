/**
 * A day at the school, Monday to Friday – the school's timetable (周一至周五 · 作息课表, Dec 2026); Saturday and
 * Sunday are rest days. Shown on /training as a dial of the day (DayDial.astro), with the school's notes on the
 * classes (src/i18n: training.classes*).
 *
 * `to`: when a block has an end – every block but waking and lights out (meals: the school, 2026-12-20). `kind`: what the dial draws – `class` an ink arc, `rest` a pale arc (the midday
 * rest; the night runs from `sleep` to `wake`), `meal` a dot.
 */
type L = { en: string; zh: string };

export type ScheduleKind = "wake" | "class" | "meal" | "rest" | "sleep";

export interface ScheduleItem {
  from: string;
  to?: string;
  what: L;
  kind: ScheduleKind;
}

export const schedule: ScheduleItem[] = [
  { from: "05:30", what: { en: "Wake up", zh: "起床" }, kind: "wake" },
  {
    from: "06:00",
    to: "07:00",
    what: { en: "Tai Chi", zh: "太极" },
    kind: "class",
  },
  { from: "07:30", to: "08:00", what: { en: "Breakfast", zh: "早餐" }, kind: "meal" },
  {
    from: "09:00",
    to: "11:00",
    what: { en: "Kung fu training", zh: "功夫训练" },
    kind: "class",
  },
  {
    from: "11:00",
    to: "11:30",
    what: { en: "Qigong", zh: "气功" },
    kind: "class",
  },
  { from: "12:00", to: "12:30", what: { en: "Lunch", zh: "午餐" }, kind: "meal" },
  {
    from: "13:00",
    to: "14:30",
    what: { en: "Midday rest", zh: "午休" },
    kind: "rest",
  },
  {
    from: "15:00",
    to: "17:30",
    what: { en: "Kung fu training", zh: "功夫训练" },
    kind: "class",
  },
  { from: "18:00", to: "18:30", what: { en: "Dinner", zh: "晚餐" }, kind: "meal" },
  {
    from: "19:00",
    to: "20:00",
    what: { en: "Evening class", zh: "晚间课程" },
    kind: "class",
  },
  { from: "22:00", what: { en: "Lights out", zh: "熄灯休息" }, kind: "sleep" },
];

/** "06:30" → 6.5 */
export const hours = (time: string): number => {
  const [h = 0, m = 0] = time.split(":").map(Number);
  return h + m / 60;
};

/** the hours of classes in a day (7) */
export const classHours = schedule
  .filter((item) => item.kind === "class" && item.to)
  .reduce((sum, item) => sum + hours(item.to!) - hours(item.from), 0);
