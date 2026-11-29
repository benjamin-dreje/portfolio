import { notFound } from "next/navigation";
import ProjectDetails from "./ProjectDetails";
import projectsData from "../../../data/projectsData";
import "./page.css";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetails key={project.slug} project={project} />;
}
