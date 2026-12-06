import { hotel } from "./config";

export const PHONE = "(619) 555-0142";
export const PHONE_HREF = "tel:+16195550142";
export const MEETINGS_PHONE = "(619) 555-0143";
export const MEETINGS_PHONE_HREF = "tel:+16195550143";
export const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Little+Italy+San+Diego+CA";

export function iso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function today() {
  return iso(new Date());
}
export function reservationEmail(subject = "Stay inquiry at Alder & Tide") {
  return `mailto:${hotel.emails.reservations}?subject=${encodeURIComponent(subject)}`;
}
export function reference() {
  return `AT-${Math.floor(1000 + Math.random() * 9000)}`;
}
