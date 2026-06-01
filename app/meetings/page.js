import MeetingList from "../components/MeetingList.jsx";

export default function MeetingsPage() {
  const meetings = [
    {
      id: 1,
      title: "Weekly Meeting",
      date: "10 June, 2026",
      type: "Online",
      participants: ["Ali", "Ahmad", "Hassan"],
    },
    {
      id: 2,
      title: "Project Kick off",
      type: "Online",
      participants: ["Hassan", "Zahra", "Aslam"],
    },
  ];

  return (
    <section>
      <h1>Upcoming Meetings</h1>

      <MeetingList meetings={meetings} />
    </section>
  );
}