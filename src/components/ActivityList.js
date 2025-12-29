import ActivityItem from './ActivityItem';

export default function ActivityList({ activities, onUpdateName, onDelete, onFinish, menuOpen, setMenuOpen }) {
  const groupedActivities = activities.reduce((groups, act) => {
    if (!groups[act.day]) groups[act.day] = [];
    groups[act.day].push(act);
    return groups;
  }, {});

  return (
    <>
      {Object.entries(groupedActivities).map(([day, acts]) => (
        <div key={day}>
          <h2>{day}</h2>
          {acts.map(act => (
            <ActivityItem
              key={act.id}
              activity={act}
              onUpdateName={onUpdateName}
              onDelete={onDelete}
              onFinish={onFinish}
              menuOpen={menuOpen}
              setMenuOpen={setMenuOpen}
            />
          ))}
        </div>
      ))}
    </>
  );
}