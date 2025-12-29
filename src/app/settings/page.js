'use client';

import { useState } from 'react';

export default function Settings() {
  const [defaultName, setDefaultName] = useState('Unnamed');

  const saveSettings = () => {
    // Save to localStorage or context
    localStorage.setItem('defaultActivityName', defaultName);
    alert('Settings saved!');
  };

  return (
    <div>
      <h2>Settings</h2>
      <label>
        Default Activity Name:
        <input
          type="text"
          value={defaultName}
          onChange={(e) => setDefaultName(e.target.value)}
        />
      </label>
      <button onClick={saveSettings}>Save</button>
    </div>
  );
}