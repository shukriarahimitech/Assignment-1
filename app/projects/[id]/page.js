export default function ProjectDetails({ params }) {
  const projects = {
    1: {
      title: "Remote Workspace Dashboard",
      description:
        "A complete dashboard for managing remote teams, tasks, meetings, and collaboration.",
      team: ["Sarah", "Ali", "John"],
      deadline: "2026-08-15",
      status: "In Progress",
      technologies: ["Next.js", "React", "CSS"],
    },

    2: {
      title: "Task Management System",
      description:
        "A task tracking application with priorities, deadlines, and progress monitoring.",
      team: ["Emma", "Michael"],
      deadline: "2026-09-01",
      status: "Completed",
      technologies: ["Next.js", "JavaScript"],
    },

    3: {
      title: "Meeting Scheduler",
      description:
        "A scheduling system for organizing meetings and team events.",
      team: ["David", "Sophia"],
      deadline: "2026-10-10",
      status: "Planning",
      technologies: ["React", "CSS"],
    },
  };

  const project = projects[params.id];

  if (!project) {
    return <h1>Project Not Found</h1>;
  }

  return (
    <section>
      <h1>{project.title}</h1>

      <h3>Full Description</h3>
      <p>{project.description}</p>

      <h3>Assigned Team</h3>
      <ul>
        {project.team.map((member, index) => (
          <li key={index}>{member}</li>
        ))}
      </ul>

      <h3>Deadline</h3>
      <p>{project.deadline}</p>

      <h3>Status</h3>
      <p>{project.status}</p>

      <h3>Technologies Used</h3>
      <ul>
        {project.technologies.map((tech, index) => (
          <li key={index}>{tech}</li>
        ))}
      </ul>
    </section>
  );
}