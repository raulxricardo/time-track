import { useState } from 'react';
import { formatTime, getDuration } from '../lib/utils';

export default function ActivityItem({ activity, onUpdateName, onDelete, onFinish, menuOpen, setMenuOpen }) {
  const { id, name, startTime, endTime } = activity;

  return (
    <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
      <span title={startTime.toLocaleString()}>
        {formatTime(startTime)}
        {endTime && ` ${formatTime(endTime)}`}
      </span>
      <input
        type="text"
        value={name}
        onChange={(e) => onUpdateName(id, e.target.value)}
        style={{ margin: '0 10px', border: 'none', background: 'transparent' }}
        onFocus={(e) => e.target.select()}
      />
      {endTime && <span> ({getDuration(startTime, endTime)})</span>}
      <div style={{ position: 'relative', marginLeft: '10px' }}>
        <button onClick={() => setMenuOpen(menuOpen === id ? null : id)}>...</button>
        {menuOpen === id && (
          <div style={{ position: 'absolute', top: '-35px', right: '0', background: 'white', border: '1px solid black', padding: '5px', zIndex: 1 }}>
            <button onClick={() => onDelete(id)}>Delete</button>
          </div>
        )}
      </div>
      {!endTime && <button onClick={() => onFinish(id)}>Finish</button>}
    </div>
  );
}