export type ImportedActivity = {
  id: string;
  day: string;
  startTime: string;
  name: string;
};

export const IMPORTED_ACTIVITIES_KEY = "time-track-imported-activities";
const ACTIVITIES_CHANGED_EVENT = "time-track-imported-activities-changed";

export function getImportedActivitiesSnapshot(): string {
  return window.localStorage.getItem(IMPORTED_ACTIVITIES_KEY) ?? "[]";
}

export function subscribeToImportedActivities(callback: () => void) {
  window.addEventListener(ACTIVITIES_CHANGED_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(ACTIVITIES_CHANGED_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function notifyImportedActivitiesChanged() {
  window.dispatchEvent(new Event(ACTIVITIES_CHANGED_EVENT));
}

export function parsePastedActivities(input: string): {
  activities: Omit<ImportedActivity, "id">[];
  errors: string[];
} {
  const rows = input.split(/\r?\n/).filter((row) => row.trim());
  const activities: Omit<ImportedActivity, "id">[] = [];
  const errors: string[] = [];

  rows.forEach((row, index) => {
    const columns = row.includes("\t") ? row.split("\t") : row.split(",");
    const [day = "", startTime = "", ...nameParts] = columns;
    const name = nameParts.join(row.includes("\t") ? "\t" : ",").trim();

    if (
      index === 0 &&
      /^(day|date)$/i.test(day.trim()) &&
      /^(time|start time|started)$/i.test(startTime.trim())
    ) {
      return;
    }

    if (!day.trim() || !startTime.trim() || !name) {
      errors.push(`Row ${index + 1} needs a day, start time, and task name.`);
      return;
    }

    activities.push({
      day: day.trim(),
      startTime: startTime.trim(),
      name,
    });
  });

  return { activities, errors };
}
