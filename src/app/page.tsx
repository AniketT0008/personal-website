"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";
import { siteConfig } from "@/data/site";
import { work } from "@/data/work";
import { skillCategories, skillsByCategory } from "@/data/skills";
import { projects, getTagById } from "@/data/projects";
import type { Project } from "@/data/projects";

const skills = skillsByCategory();
const teamEntries = work.filter((entry) => entry.employmentType === "Design Team");

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  return (
    <article className="simple-card">
      <button type="button" className="project-open" onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} details`}>
        <span className="simple-card-media">
          <Image src={project.cover} alt="" fill unoptimized />
        </span>
        <span className="project-title">{project.title}<ArrowUpRight size={20} aria-hidden /></span>
      </button>
      <p>{project.summary}</p>
      <div className="simple-card-meta">
        <span>{project.tags.slice(0, 2).map(id => getTagById(id)?.label).filter(Boolean).join(" · ")}</span>
        <span>{project.year}</span>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <div className="simple-home" id="top">
      <section className="simple-hero" id="about" aria-label="About me">
        <div>
          <p className="simple-eyebrow">Engineering I &nbsp;/&nbsp; McMaster University</p>
          <h1>Aniket Thakur<span aria-hidden="true">.</span></h1>
          <p className="simple-lede">
            I build robots and write the software that helps them see and move.
            At McMaster, I work on target tracking for RoboMaster and plan thermal image processing for FIRESAT.
          </p>
          <div className="simple-actions">
            <Link className="simple-button simple-button-primary" href="#projects">View projects ↓</Link>
            <Link className="simple-button" href="/about">More about me</Link>
          </div>
        </div>
        <Image className="assembly" src="/images/assembly.svg" width={600} height={360} priority unoptimized alt="" />
      </section>

      <section className="simple-section" id="projects">
        <header className="simple-section-heading project-heading">
          <h2>Projects <sup>{String(projects.length).padStart(2, "0")}</sup></h2>
        </header>
        <div className="simple-card-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />
          ))}
        </div>
      </section>

      <section className="simple-section skills-section" id="skills">
        <h2>Skills</h2>
        <dl>
          {skillCategories.map(category => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>{skills[category].map(skill => skill.label).join(" · ")}</dd>
            </div>
          ))}
        </dl>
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
        <Link className="simple-text-link" href="/experience">Education and experience <ArrowUpRight size={14} aria-hidden /></Link>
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
          <a className="simple-button" href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={16} aria-hidden />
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
