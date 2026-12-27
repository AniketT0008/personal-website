import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectById } from "@/data/projects";
import { ProjectDetails } from "@/components/ProjectModal";

type Props = { params: { id: string } };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProjectById(params.id);
  if (!project) notFound();
  const title = `${project.title} — Aniket Thakur`;
  const url = `/projects/${project.id}`;
  return {
    title, description: project.summary, alternates: { canonical: url },
    openGraph: { images: [{ url: `/social/${project.id}.png`, width: 1200, height: 630 }], title, description: project.summary, url },
    twitter: { images: [`/social/${project.id}.png`], card: "summary_large_image", title, description: project.summary },
  };
}

export default function ProjectPage({ params }: Props) {
  const project = getProjectById(params.id);
  if (!project) notFound();
  return (
    <article className="project-page mx-auto max-w-3xl py-10">
      <header className="px-5 pb-6">
        <Link className="simple-text-link" href="/#projects">← Projects</Link>
        <p className="simple-eyebrow mt-8">{project.year}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{project.title}</h1>
        <p className="mt-4 text-fg-muted">{project.summary}</p>
      </header>
      <ProjectDetails project={project} />
    </article>
  );
}
