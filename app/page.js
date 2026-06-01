import StatisticsCard from "./components/StatsCard.jsx";
import ActivityList from "./components/ActivityList.jsx";

export default function Home() {
  return (
    <div>
      <h1>Remote Team Workspace Dashboard</h1>

      <p>
        Manage projects, tasks, meetings, and collaboration in one place.
      </p>

      <div className="card-container">
        <StatisticsCard title="Active Projects" value="3" />
        <StatisticsCard title="Open Tasks" value="4" />
        <StatisticsCard title="Team Members" value="3" />
      </div>

      <ActivityList />
    </div>
  );
}