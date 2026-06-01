export default function Team() {
  const members = [
    {
      id: 1,
      name: "Ahmad Ali",
      role: "Manager",
    },
    {
      id: 2,
      name: "Sahar Karim",
      role: "Developer",
    },
    {
      id: 3,
      name: "Zahra Alawee",
      role: "Designer",
    },
  ];

  return (
    <section>
      <h1>Team Members</h1>

      {members.map((member) => (
        <div key={member.id}>
          <h3>{member.name}</h3>
          <p>{member.role}</p>
        </div>
      ))}
    </section>
  );
}