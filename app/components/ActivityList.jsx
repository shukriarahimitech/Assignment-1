export default function ActivityList() {
  const activities = [
    "Activity 1, completed",
    "Activity 2, Has not started yet",
    "Activity 3, pending",
  ];

  return (
    <div className="activity">
      <h2>Recent Activities</h2>

      <ul>
        {activities.map((activity, index) => (
          <li key={index}>{activity}</li>
        ))}
      </ul>
    </div>
  );
}