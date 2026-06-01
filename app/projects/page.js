import Link from "next/link";
import ProjectCard from "../components/ProjectCard";

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Remote Workspace Dashboard",
      description: "Manage remote teams and projects.",
      status: "In Progress",
      technologies: ["Next.js", "Tailwind CSS"],
    },

    {
      id: 2,
      title: "Management",
      description: "Manage tasks and deadlines.",
      status: "Pending",
      technologies: ["JavaScript"],
    },

    {
      id: 3,
      title: "Monitoring",
      description: "Monitor Projects.",
      status: "Planning",
      technologies: ["React"],
    },
  ];

  return (
    <section>
      <h1>Projects</h1>

      <div className="projects-grid">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              status={project.status}
              technologies={project.technologies}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}