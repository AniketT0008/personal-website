"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";
import { siteConfig } from "@/data/site";
import { work } from "@/data/work";
import { projects, getTagById } from "@/data/projects";
import type { Project } from "@/data/projects";

const filters = ["All", "Hardware", "Hackathons", "Algorithms"] as const;
function projectGroup({ category }: Project) {
  if (category === "Hackathons") return "Hackathons";
  if (category === "Software") return "Algorithms";
  return "Hardware";
}

const orderedProjects = [...projects].sort((a, b) =>
  filters.indexOf(projectGroup(a)) - filters.indexOf(projectGroup(b))
);
const teamEntries = work.filter((entry) => entry.employmentType === "Design Team");

const plainButtonStyle = {
  border: 0,
  padding: 0,
  background: "transparent",
  color: "inherit",
  font: "inherit",
  cursor: "pointer",
} as const;

function ProjectCard({
  project,
  label,
  onOpen,
}: {
  project: Project;
  label: string;
  onOpen: (project: Project) => void;
}) {
  return (
    <article className="simple-card">
      <button
        type="button"
        className="simple-card-media"
        style={plainButtonStyle}
        aria-label={`Open ${project.title} details`}
        onClick={() => onOpen(project)}
      >
        <span className="simple-card-photo">
          <Image src={project.cover} alt="" fill unoptimized />
        </span>
      </button>
      <div className="simple-card-meta">
        <span>{label}</span>
        <span>{project.year}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="simple-tags">
        {project.tags.slice(0, 4).map((id) => {
          const tag = getTagById(id);
          return tag ? <span key={tag.id}>{tag.label}</span> : null;
        })}
      </div>
      <div className="simple-card-links">
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            Demo <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            Source <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
        <button
          className="simple-text-link"
          type="button"

          onClick={() => onOpen(project)}
        >
          Details <ArrowUpRight size={14} aria-hidden />
        </button>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const visible = orderedProjects.filter((project) =>
    filter === "All" || filter === projectGroup(project)
  );

  return (
    <div className="simple-home">
      <section className="simple-hero" id="top">
        <div className="simple-hero-copy">
          <p className="simple-eyebrow">McMaster Engineering I · Hamilton, ON</p>
          <h1>Aniket Thakur</h1>
          <p className="simple-lede">
            I build robots and write the software that helps them see and move.
            My latest projects connect computer vision with embedded controllers,
            from steering a robot with hand gestures to tuning a balancing robot.
          </p>
          <div className="simple-actions">
            <Link className="simple-button simple-button-primary" href="#projects">Explore projects ↓</Link>
            <a className="simple-button" href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </div>
        <figure className="simple-hero-photo">
          <Image
            src="/images/projects/gesture-robot.png"
            alt="ESP32 robot used in the gesture-control project"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 42vw"
            className="simple-hero-image"
          />
          <figcaption>Gesture-Controlled Robot · 2026</figcaption>
        </figure>
      </section>

      <section className="simple-section" id="projects">
        <header className="simple-section-heading project-heading">
          <h2>Projects</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button type="button" key={item} aria-pressed={filter === item}
                onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
        </header>
        <div className="simple-card-grid">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} label={project.category} onOpen={setActiveProject} />
          ))}
        </div>
      </section>

      <section className="simple-section" id="teams">
        <header className="simple-section-heading">
          <h2>Design teams</h2>
        </header>
        <div className="simple-team-list">
          {teamEntries.map((entry) => (
            <article className="simple-team-row" key={entry.id}>
              <div>
                <p className="simple-kicker">{entry.dateRange}</p>
                <h3>{entry.role}</h3>
                <p className="simple-team-name">{entry.company}</p>
              </div>
              <p>{entry.description}</p>
            </article>
          ))}
        </div>
        <Link className="simple-text-link" href="/experience">More about education and teams <ArrowUpRight size={14} aria-hidden /></Link>
      </section>

      <section className="simple-contact" id="contact">
        <div>
          <h2>Get in touch</h2>
          <p>Open to co-ops, design-team work, and collaborations in robotics and embedded systems.</p>
        </div>
        <div className="simple-actions">
          <a className="simple-button simple-button-primary" href={"mailto:" + siteConfig.email}>
            <Mail size={15} aria-hidden /> Email
          </a>
          <a className="simple-button" href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
      </section>

      <footer className="simple-footer">
        <span>© 2026 Aniket Thakur</span>
        <Link href="#top">Back to top ↑</Link>
      </footer>
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
