/** Betriebsferien-Popup: gemeinsame Logik für HolidayPopup und JobStoerer. */
const SEEN_KEY = "holiday-2026-seen";
/** Ab 3.1.2027, 23:59 Uhr (Schweizer Zeit) erscheint das Popup nicht mehr. */
const END = Date.parse("2027-01-03T23:59:00+01:00");

export const HOLIDAY_CLOSED = "holiday:closed";

export function holidayPending(): boolean {
  if (Date.now() >= END) return false;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
}

export function markHolidaySeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* Speicher blockiert – Popup erscheint dann beim nächsten Seitenaufruf erneut */
  }
}
