import Link from "next/link";

export default function AppHeader() {
  return (
    <header className="flex w-full max-w-5xl items-center justify-between gap-4">
      <Link
        href="/"
        className="text-lg font-bold tracking-tight text-zinc-900"
      >
        Time Tracker
      </Link>
      <Link
        href={{ pathname: "/imports" }}
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M12 16V4m0 0L7 9m5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5"
          />
        </svg>
        Import activities
      </Link>
    </header>
  );
}
