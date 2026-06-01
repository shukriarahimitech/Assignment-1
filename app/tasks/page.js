export default function Tasks() {
  const tasks = [
    {
      id: 1,
      title: "Dashboard Design",
    },
    {
      id: 2,
      title: "Performing Tasks",
    },
    {
      id: 3,
      title: "Update Documentations",
    },
  ];

  return (
    <section>
      <h1>Tasks</h1>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
        </div>
      ))}
    </section>
  );
}