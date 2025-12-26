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
    return date.toTimeString().slice(0, 5);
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
                <span>{formatTime(act.startTime)}</span>
                <input
                  type="text"
                  value={act.name}
                  onChange={(e) => updateName(act.id, e.target.value)}
                  style={{ margin: '0 10px', border: 'none', background: 'transparent' }}
                  onFocus={(e) => e.target.select()}
                />
                <button onClick={() => setMenuOpen(menuOpen === act.id ? null : act.id)}>...</button>
                {menuOpen === act.id && (
                  <div style={{ position: 'absolute', background: 'white', border: '1px solid black', padding: '5px' }}>
                    <button onClick={() => deleteActivity(act.id)}>Delete</button>
                  </div>
                )}
                {!act.endTime && <button onClick={() => finishActivity(act.id)}>Finish</button>}
                {act.endTime && <span> - {formatTime(act.endTime)}</span>}
              </div>
            ))}
          </div>
        ))}
      </main>
    </div>
  );
}
