"use client";

import { useState, useEffect } from "react";

export default function LandingPage() {
  const [currentDate, setCurrentDate] = useState<string>("");

  useEffect(() => {
    const now = new Date();
    setCurrentDate(
      now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col items-center p-8 font-sans">
      <div className="w-full max-w-2xl mt-16 md:mt-24 flex flex-col items-center">
        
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
        <button className="flex items-center justify-center gap-2 bg-zinc-900 text-white px-8 py-3.5 rounded-xl font-medium hover:bg-zinc-800 active:scale-[0.98] transition-all shadow-sm mb-16">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Start activity
        </button>

        {/* Empty State */}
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

      </div>
    </main>
  );
}
