"use client";

import { useState, useSyncExternalStore } from "react";
import AppHeader from "./components/AppHeader";

type Activity = {
  id: string;
  name: string;
  startTime: Date;
  endTime?: Date;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

// The date is read once after hydration and has no subscription source.
const subscribeToDateChanges = () => () => {};
const getCurrentDate = () => dateFormatter.format(new Date());
// An empty server snapshot avoids rendering a server-time-zone-specific date.
const getServerDate = () => "";
const formatTime = (date: Date) => timeFormatter.format(date);

export default function LandingPage() {
  const currentDate = useSyncExternalStore(
    subscribeToDateChanges,
    getCurrentDate,
    getServerDate
  );
  const [activities, setActivities] = useState<Activity[]>([]);

  /**
   * Ends any running activity and starts a new one at the same instant.
   * The functional update applies the transition to the latest activity list.
   */
  const handleStartActivity = () => {
    const now = new Date();
    const newActivity: Activity = {
      id: crypto.randomUUID(),
      name: "",
      startTime: now,
    };

    setActivities((prev) => {
      const completedActivities = prev.map((activity) =>
        activity.endTime ? activity : { ...activity, endTime: now }
      );

      return [newActivity, ...completedActivities];
    });
  };

  /**
   * Marks the selected activity as complete at the current time.
   *
   * @param id - ID of the activity to stop.
   */
  const handleStopActivity = (id: string) => {
    const endTime = new Date();

    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id ? { ...activity, endTime } : activity
      )
    );
  };

  /**
   * Updates an activity name without changing its timing information.
   *
   * @param id - ID of the activity to rename.
   * @param newName - Replacement name entered by the user.
   */
  const handleUpdateActivityName = (id: string, newName: string) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id ? { ...activity, name: newName } : activity
      )
    );
  };

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col items-center px-5 py-6 font-sans sm:px-8">
      <AppHeader />
      <div className="w-full max-w-2xl mt-12 md:mt-16 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-2">
            Time Tracker
          </h1>
          <p className="text-lg text-zinc-500 h-7 flex items-center justify-center font-medium">
            {currentDate ? currentDate : <span className="opacity-0">Loading...</span>}
          </p>
        </div>

        {/* CTA */}
        <button 
          onClick={handleStartActivity}
          className="flex items-center justify-center gap-2 bg-zinc-900 text-white px-8 py-3.5 rounded-xl font-medium hover:bg-zinc-800 active:scale-[0.98] transition-all shadow-sm mb-16"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Start activity
        </button>

        {/* Activities or Empty State */}
        {activities.length === 0 ? (
          <div className="w-full bg-white border border-zinc-200 rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)]">
            <div className="w-14 h-14 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-400 mb-4 ring-1 ring-zinc-100">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-zinc-500 font-medium text-lg">
              There are no registered activities for today.
            </p>
          </div>
        ) : (
          <div className="w-full flex flex-col gap-3">
            {activities.map((activity) => (
              <div 
                key={activity.id} 
                className="w-full bg-white border border-zinc-200 rounded-2xl p-4 flex items-center justify-between shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] transition-all hover:border-zinc-300"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div 
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      !activity.endTime 
                        ? "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)] animate-pulse" 
                        : "bg-zinc-300"
                    }`}
                  />
                  <input
                    type="text"
                    value={activity.name}
                    onChange={(e) => handleUpdateActivityName(activity.id, e.target.value)}
                    placeholder="Call on name"
                    className="flex-1 bg-transparent border-none outline-none font-medium text-zinc-900 placeholder:text-zinc-400 focus:ring-0 text-lg min-w-0"
                  />
                </div>
                <div className="flex items-center gap-3 md:gap-4 shrink-0">
                  <div className="text-zinc-600 font-medium whitespace-nowrap font-mono text-sm bg-zinc-100/50 px-3 py-1.5 rounded-lg border border-zinc-200/50">
                    {formatTime(activity.startTime)}
                    {activity.endTime && ` - ${formatTime(activity.endTime)}`}
                  </div>
                  {!activity.endTime && (
                    <button 
                      onClick={() => handleStopActivity(activity.id)}
                      className="text-sm font-bold text-red-600 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors border border-transparent hover:border-red-100"
                    >
                      STOP
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
