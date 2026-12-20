import type { CalendarManagerClass } from "./types";

export async function uploadIcs(
  this: CalendarManagerClass,
  subgroup: string,
  startDate: Date,
  ics: string
) {
  if (!this.calendars[subgroup]) {
    console.warn("⚠️ No calendar for group", subgroup);
    return;
  }
  const response = await this.client.createCalendarObject({
    calendar: this.calendars[subgroup],
    filename: `${startDate.toISOString()}@${subgroup}.ics`,
    iCalString: ics,
  });
  if (!response.ok) {
    console.error(
      "‼️ Calendar backend returned",
      response.status,
      response.statusText
    );
    console.debug(await response.text());
  }
}
