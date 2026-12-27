"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, ScanLine, RadioTower, Cpu, Code2, Layers, Aperture, ChevronDown } from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";
import { siteConfig } from "@/data/site";
import { work } from "@/data/work";
import { skillCategories, skillsByCategory } from "@/data/skills";
import { projects, getTagById, getProjectById } from "@/data/projects";
import type { Project } from "@/data/projects";

const skills = skillsByCategory();
const icons = [Code2, Aperture, Layers, Cpu];
const featured = ["gesture-controlled-robot", "portfolio-builder", "competition-robotics"];
const ordered = [...projects].sort((a, b) =>
  (featured.includes(a.id) ? featured.indexOf(a.id) : featured.length) -
  (featured.includes(b.id) ? featured.indexOf(b.id) : featured.length)
);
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
      <a className="project-open" href={`/projects/${project.id}`}
        onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          window.history.pushState({ portfolioProject: project.id }, "", event.currentTarget.href);
          onOpen(project);
        }}
        aria-label={`Open ${project.title} details`}>
        <span className="simple-card-media">
          <Image src={project.cover} alt="" fill unoptimized />
        </span>
        <span className="project-title">{project.title}<ArrowUpRight size={20} aria-hidden /></span>
      </a>
      <p>{project.summary}</p>
      <div className="simple-card-meta">
        <span>{project.tags.slice(0, 2).map(id => getTagById(id)?.label).filter(Boolean).join(" · ")}</span>
        <span>{project.year}</span>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [expanded, setExpanded] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    function restoreProject() {
      const id = window.location.pathname.match(/^\/projects\/([^/]+)$/)?.[1];
      setActiveProject(id ? getProjectById(id) ?? null : null);
    }
    window.addEventListener("popstate", restoreProject);
    return () => window.removeEventListener("popstate", restoreProject);
  }, []);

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
            <Link className="simple-button" href="#contact"><Mail size={16} aria-hidden /> Get in touch</Link>
          </div>
        </div>
        <Image className="assembly" src="/images/assembly.svg" width={600} height={360} priority unoptimized alt="" />
      </section>

      <section className="simple-section" id="projects">
        <header className="simple-section-heading project-heading">
          <h2>{expanded ? "All projects" : "Selected projects"}</h2>
          <button className="project-switch" aria-expanded={expanded} aria-controls="project-list"
            onClick={() => setExpanded(value => !value)}>
            {expanded ? "Show highlights" : `View all ${projects.length}`} <ChevronDown size={17} aria-hidden />
          </button>
        </header>
        <div className="simple-card-grid" id="project-list">
          {(expanded ? ordered : ordered.slice(0, 3)).map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />
          ))}
        </div>
      </section>

      <div className="profile-grid">
        <section id="teams">
          <h2>Design teams</h2>
          {teamEntries.map(entry => {
            const isVision = entry.id === "robomaster";
            const Icon = isVision ? ScanLine : RadioTower;
            return (
              <article className="team-feature" key={entry.id}>
                <span className="team-symbol"><Icon size={24} aria-hidden /></span>
                <div>
                  <h3>{entry.company}</h3>
                  <p className="team-role">{entry.role}</p>
                  <p>{isVision
                    ? "I work on the Sentry robot’s vision system, using Python on an Orange Pi to detect and track targets."
                    : "I’m planning how a high-altitude balloon can process thermal images on board to spot wildfires."}</p>
                </div>
              </article>
            );
          })}
          <Link className="simple-text-link" href="/experience">Education and experience <ArrowUpRight size={16} aria-hidden /></Link>
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <dl>
            {skillCategories.map((category, index) => {
              const Icon = icons[index];
              return (
                <div key={category} className="skill-line">
                  <dt><Icon size={18} aria-hidden />{category}</dt>
                  <dd>
                    {skills[category].map(skill => (
                      <span key={skill.id}>{skill.label}</span>
                    ))}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      </div>

      <section className="simple-contact" id="contact">
        <div>
          <h2>Get in touch</h2>
          <p>I’m looking for co-op opportunities and collaborators in robotics, embedded systems and computer vision.</p>
        </div>
        <div className="simple-actions">
          <a className="simple-button simple-button-primary" href={"mailto:" + siteConfig.email}>
            <Mail size={15} aria-hidden /> Email me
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
      <ProjectModal project={activeProject} onClose={() => window.history.back()} />
    </div>
  );
}
