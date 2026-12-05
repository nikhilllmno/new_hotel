export const PHONE = "(619) 555-0142";
export const PHONE_HREF = "tel:+16195550142";
export const MEETINGS_PHONE = "(619) 555-0143";
export const MEETINGS_PHONE_HREF = "tel:+16195550143";
export const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Little+Italy+San+Diego+CA";
export const INSTAGRAM_URL = "https://www.instagram.com/alderandtidehotel/";
export const MAX_NIGHTS = 14;

export function iso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function parse(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
export function today() {
  return iso(new Date());
}
export function addDays(s, n) {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return iso(d);
}
export function nightsBetween(a, b) {
  return Math.round((parse(b) - parse(a)) / 86400000);
}
export function fmtDay(s) {
  return parse(s).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
export function money(n) {
  return `$${n.toLocaleString("en-US")}`;
}
export function reference() {
  return `AT-${Math.floor(1000 + Math.random() * 9000)}`;
}

function hash(s) {
  let h = 2166136261;
  for (const c of s) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export function nightlyRate(room, day) {
  const dow = parse(day).getDay();
  return Math.round(room.rate * (dow === 5 || dow === 6 ? 1.12 : 1));
}
export function unitsLeft(room, day) {
  const r = hash(room.name + day) % 100;
  if (r < 7) return 0;
  if (r < 22) return 1 + (r % 2);
  return 6;
}
export function stayInfo(room, checkin, nights) {
  let left = Infinity;
  let total = 0;
  for (let i = 0; i < nights; i++) {
    const day = addDays(checkin, i);
    left = Math.min(left, unitsLeft(room, day));
    total += nightlyRate(room, day);
  }
  const advance = Math.round(total * 0.85);
  return {
    left,
    flexible: { total, night: Math.round(total / nights) },
    advance: { total: advance, night: Math.round(advance / nights) },
  };
}
export function nextAvailable(room, checkin, nights) {
  for (let i = 1; i <= 10; i++) {
    const c = addDays(checkin, i);
    if (stayInfo(room, c, nights).left > 0) return c;
  }
  return null;
}
