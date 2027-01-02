"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, CircuitBoard, Cpu, Code2, ChevronDown, DraftingCompass, Cog } from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";
import { work } from "@/data/work";
import { skillCategories, skillsByCategory } from "@/data/skills";
import { projects, getTagById, getProjectById } from "@/data/projects";
import type { Project } from "@/data/projects";

const skills = skillsByCategory();
const icons = [Code2, Cpu, Cog, DraftingCompass];
const featured = ["stm32-firmware", "stm32-dev-board", "gesture-controlled-robot", "competition-robotics"];
const priority = [...featured, "pcb-design-portfolio"];
const ordered = [...projects].sort((a, b) =>
  (priority.includes(a.id) ? priority.indexOf(a.id) : priority.length) -
  (priority.includes(b.id) ? priority.indexOf(b.id) : priority.length)
);
const teamEntries = work.filter((entry) => entry.employmentType === "Student organization");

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
        <span>{project.category === "Hackathons" ? "Team hackathon" : project.tags.slice(0, 2).map(id => getTagById(id)?.label).filter(Boolean).join(" · ")}</span>
        <span>{project.id === "gesture-controlled-robot" ? "61/61 held-out samples" : project.year}</span>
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
            I build robots and write embedded firmware.
            I’m a first-year engineering co-op student at McMaster University. I’m looking for a May–August 2027 co-op in firmware, hardware testing or robotics in the GTA or Hamilton.
          </p>
          <div className="simple-actions">
            <Link className="simple-button simple-button-primary" href="#projects">View projects ↓</Link>
            <Link className="simple-button" href="/contact"><Mail size={16} aria-hidden /> Get in touch</Link>
          </div>
        </div>
        <Image className="assembly" src="/images/assembly.svg" width={600} height={360} priority unoptimized alt="" />
      </section>

      <section className="simple-section" id="projects">
        <header className="simple-section-heading project-heading">
          <h2>{expanded ? "All projects" : "Projects"}</h2>
          <button className="project-switch" aria-expanded={expanded} aria-controls="project-list"
            onClick={() => setExpanded(value => !value)}>
            {expanded ? "Show highlights" : "View all"} <ChevronDown size={17} aria-hidden />
          </button>
        </header>
        <div className={expanded ? "simple-card-grid" : "simple-card-grid simple-card-grid-featured"} id="project-list">
          {(expanded ? ordered : ordered.slice(0, 4)).map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />
          ))}
        </div>
        {expanded && (
          <div className="mt-10 flex justify-center">
            <Link className="simple-button" href="/contact">
              More projects <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        )}
      </section>

      <div className="profile-grid">
        <section id="teams">
          <h2>Campus involvement</h2>
          {teamEntries.map(entry => (
            <article className="team-feature" key={entry.id}>
              <span className="team-symbol"><CircuitBoard size={24} aria-hidden /></span>
              <div>
                <h3>{entry.company}</h3>
                <p>{entry.description}</p>
              </div>
            </article>
          ))}
          <Link className="simple-text-link" href="/about">About me <ArrowUpRight size={16} aria-hidden /></Link>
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

      <footer className="simple-footer">
        <span>© 2026 Aniket Thakur</span>
        <Link href="#top">Back to top ↑</Link>
      </footer>
      <ProjectModal project={activeProject} onClose={() => window.history.back()} />
    </div>
  );
}
