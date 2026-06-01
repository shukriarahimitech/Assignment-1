export default function MeetingList({ meetings }) {
  return (
    <div>
      {meetings.map((meeting) => (
        <div key={meeting.id} className="card">
          <h3>{meeting.title}</h3>

          <p>Date: {meeting.date}</p>

          <p>Type: {meeting.type}</p>

          <p>
            Participants: {meeting.participants.join(", ")}
          </p>
        </div>
      ))}
    </div>
  );
}