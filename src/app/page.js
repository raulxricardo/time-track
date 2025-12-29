'use client';

import { useState } from 'react';
import styles from "./page.module.css";
import StartButton from '../components/StartButton';
import ActivityList from '../components/ActivityList';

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

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <StartButton onClick={startActivity} />

        <ActivityList
          activities={activities}
          onUpdateName={updateName}
          onDelete={deleteActivity}
          onFinish={finishActivity}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />
      </main>
    </div>
  );
}
