'use client';

import { useState } from 'react';
import styles from "./page.module.css";

export default function Home() {
  const [activities, setActivities] = useState([]);
  const [menuOpen, setMenuOpen] = useState(null);

  const startActivity = () => {
    const now = new Date();
    const newActivity = {
      id: now.getTime(),
      name: 'Unnamed',
      startTime: now,
      endTime: null,
      day: now.toDateString(),
    };
    setActivities(prev => [...prev, newActivity]);
  };

  const finishActivity = (id) => {
    setActivities(prev => prev.map(act =>
      act.id === id ? { ...act, endTime: new Date() } : act
    ));
  };

  const updateName = (id, name) => {
    setActivities(prev => prev.map(act =>
      act.id === id ? { ...act, name } : act
    ));
  };

  const deleteActivity = (id) => {
    setActivities(prev => prev.filter(act => act.id !== id));
    setMenuOpen(null);
  };

  const groupedActivities = activities.reduce((groups, act) => {
    if (!groups[act.day]) groups[act.day] = [];
    groups[act.day].push(act);
    return groups;
  }, {});

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  const getDuration = (start, end) => {
    const diff = end - start;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Time Tracker</h1>
        <button onClick={startActivity}>Start Tracking</button>
        {Object.entries(groupedActivities).map(([day, acts]) => (
          <div key={day}>
            <h2>{day}</h2>
            {acts.map(act => (
              <div key={act.id} style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
                <span title={act.startTime.toLocaleString()}>{formatTime(act.startTime)}{act.endTime && ` ${formatTime(act.endTime)}`}</span>
                <input
                  type="text"
                  value={act.name}
                  onChange={(e) => updateName(act.id, e.target.value)}
                  style={{ margin: '0 10px', border: 'none', background: 'transparent' }}
                  onFocus={(e) => e.target.select()}
                />
                {act.endTime && <span> ({getDuration(act.startTime, act.endTime)})</span>}
                <div style={{ position: 'relative', marginLeft: '10px' }}>
                  <button onClick={() => setMenuOpen(menuOpen === act.id ? null : act.id)}>...</button>
                  {menuOpen === act.id && (
                    <div style={{ position: 'absolute', top: '-35px', right: '0', background: 'white', border: '1px solid black', padding: '5px', zIndex: 1 }}>
                      <button onClick={() => deleteActivity(act.id)}>Delete</button>
                    </div>
                  )}
                </div>
                {!act.endTime && <button onClick={() => finishActivity(act.id)}>Finish</button>}
              </div>
            ))}
          </div>
        ))}
      </main>
    </div>
  );
}
