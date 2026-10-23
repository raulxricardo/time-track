"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import AppHeader from "../components/AppHeader";
import {
  ImportedActivity,
  getImportedActivitiesSnapshot,
  notifyImportedActivitiesChanged,
  parsePastedActivities,
  IMPORTED_ACTIVITIES_KEY,
  subscribeToImportedActivities,
} from "../lib/imported-activities";

export default function ImportsPage() {
  const activitiesSnapshot = useSyncExternalStore(
    subscribeToImportedActivities,
    getImportedActivitiesSnapshot,
    () => "[]"
  );
  const activities = useMemo<ImportedActivity[]>(() => {
    try {
      const stored: unknown = JSON.parse(activitiesSnapshot);
      return Array.isArray(stored)
        ? stored.filter(
            (activity): activity is ImportedActivity =>
              typeof activity === "object" &&
              activity !== null &&
              typeof activity.id === "string" &&
              typeof activity.day === "string" &&
              typeof activity.startTime === "string" &&
              typeof activity.name === "string"
          )
        : [];
    } catch {
      return [];
    }
  }, [activitiesSnapshot]);
  const [pastedRows, setPastedRows] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  const saveActivities = (nextActivities: ImportedActivity[]) => {
    window.localStorage.setItem(
      IMPORTED_ACTIVITIES_KEY,
      JSON.stringify(nextActivities)
    );
    notifyImportedActivitiesChanged();
  };

  const handleImport = () => {
    const parsed = parsePastedActivities(pastedRows);
    setErrors(parsed.errors);

    if (parsed.activities.length === 0) {
      setMessage("");
      if (parsed.errors.length === 0) {
        setErrors(["Paste at least one row with a day, start time, and task name."]);
      }
      return;
    }

    const imported = parsed.activities.map((activity) => ({
      ...activity,
      id: crypto.randomUUID(),
    }));

    saveActivities([...imported, ...activities]);
    setPastedRows("");
    setMessage(
      `Imported ${imported.length} ${imported.length === 1 ? "activity" : "activities"}.`
    );
  };

  const handleDelete = (id: string) => {
    saveActivities(activities.filter((activity) => activity.id !== id));
    setMessage("Activity deleted.");
  };

  return (
    <main className="min-h-screen bg-zinc-50 px-5 py-6 text-zinc-900 sm:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <AppHeader />

        <section className="mt-12 w-full md:mt-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-600">
              Your records
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Imported activities
            </h1>
            <p className="mt-3 max-w-2xl text-zinc-500">
              Paste rows copied from a spreadsheet. Use columns in this order:
              day, start time, and task name.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <label
              htmlFor="spreadsheet-data"
              className="mb-2 block text-sm font-semibold text-zinc-800"
            >
              Spreadsheet rows
            </label>
            <textarea
              id="spreadsheet-data"
              value={pastedRows}
              onChange={(event) => {
                setPastedRows(event.target.value);
                setMessage("");
                setErrors([]);
              }}
              placeholder={'2026-10-23\t09:30\tPlanning meeting'}
              rows={5}
              className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 font-mono text-sm text-zinc-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-500">
                One activity per row. A header row is optional.
              </p>
              <button
                type="button"
                onClick={handleImport}
                className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 active:scale-[0.98]"
              >
                Import rows
              </button>
            </div>
            {message && (
              <p role="status" className="mt-3 text-sm font-medium text-emerald-700">
                {message}
              </p>
            )}
            {errors.length > 0 && (
              <ul className="mt-3 space-y-1 text-sm text-red-700" role="alert">
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-10">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Saved rows</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {activities.length} {activities.length === 1 ? "activity" : "activities"} stored in this browser
                </p>
              </div>
            </div>

            {activities.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
                <p className="font-medium text-zinc-700">No imported activities yet</p>
                <p className="mt-2 text-sm text-zinc-500">
                  Paste your spreadsheet rows above to add them here.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
                      <tr>
                        <th scope="col" className="px-5 py-4 font-semibold">Day</th>
                        <th scope="col" className="px-5 py-4 font-semibold">Start time</th>
                        <th scope="col" className="px-5 py-4 font-semibold">Task</th>
                        <th scope="col" className="px-5 py-4 text-right font-semibold">&nbsp;</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {activities.map((activity) => (
                        <tr key={activity.id} className="text-zinc-700">
                          <td className="whitespace-nowrap px-5 py-4">{activity.day}</td>
                          <td className="whitespace-nowrap px-5 py-4 font-mono text-xs">{activity.startTime}</td>
                          <td className="px-5 py-4 font-medium text-zinc-900">{activity.name}</td>
                          <td className="px-5 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => handleDelete(activity.id)}
                              aria-label={`Delete ${activity.name}`}
                              className="rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 hover:text-red-700"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 text-center">
            <Link href="/" className="text-sm font-medium text-zinc-500 hover:text-zinc-800">
              Back to time tracker
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
