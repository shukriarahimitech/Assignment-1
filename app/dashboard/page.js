import Link from "next/link";

export default function Dashboard() {
  return (
    <section>
      <h1>Remote Team Workspace</h1>

      <p>
        Managing projects, tasks, meetings, and collaboration in one place.
      </p>

      <div>
        <Link href="/projects">Projects</Link>{" | "}
        <Link href="/tasks">Tasks</Link>{" | "}
        <Link href="/team">Team</Link>{" | "}
        <Link href="/meetings">Meetings</Link>
      </div>

      <div>
        <h2>Workspace Overview</h2>

        <ul>
          <li>2 Active Projects</li>
          <li>3 Open Task</li>
          <li>12 Team Members</li>
          <li>2 Upcoming Meetings</li>
        </ul>
      </div>
    </section>
  );
}