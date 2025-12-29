import Link from 'next/link';

import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <nav>
        <Link href="/">Home</Link> | <Link href="/settings">Settings</Link>
      </nav>
      <h1>Time Tracker</h1>
    </header>
  );
}