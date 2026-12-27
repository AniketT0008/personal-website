"use client";

import { useEffect, useRef } from "react";
import { GestureStudy } from "./GestureStudy";
import Image from "next/image";

import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { getTagById, categoryColors } from "@/data/projects";
import { TagPill } from "@/components/TagPill";
import { GitHubIcon } from "@/components/icons";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!project || !node) return;
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
    };
  }, [project]);

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-modal-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href], video[controls]");
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
    >
      {project && (
        <div className="flex max-h-[92dvh] flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-[color:var(--border)] px-5 py-4">
            <h2 id="project-modal-title" className="text-lg font-semibold">{project.title}</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="p-2">
              <X size={20} />
            </button>
          </header>
          <ProjectDetails project={project} />
        </div>
      )}
    </dialog>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  if (project.id === "gesture-controlled-robot") return <GestureStudy />;
  return (
    <div className="overflow-y-auto px-5 py-4 space-y-5">
      {project.id === "stm32-firmware" ? (
        <section className="bench" aria-label="Hardware validation">
          <h3>STM32F446RE · Hardware validation</h3>
          <dl>
            <div><dt>STATUS replies</dt><dd>10,000</dd></div>
            <div><dt>Lines checked</dt><dd>90,000</dd></div>
            <div><dt>Replies / sec</dt><dd>71.7</dd></div>
          </dl>
          <p>All nine lines of every reply passed the format and counter checks in a 139.422-second run.</p>
          <ul>
            <li>UART overruns <b>0</b></li>
            <li>RX buffer drops <b>0</b></li>
            <li>Message queue rejections <b>0</b></li>
          </ul>
          <details>
            <summary>What else did the test cover?</summary>
            <p>I tested invalid commands, length limits and recovery after oversized input. A final PING confirmed the board was still responding. The counters above describe this run at 115,200 baud.</p>
          </details>
        </section>
      ) : project.videoUrl ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-bg-muted">
          <video className="h-full w-full object-contain" controls preload="none" playsInline poster={project.videoPoster}>
            <source src={project.videoUrl} type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </div>
      ) : project.thumbnail ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-bg-muted">
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, 42rem"
            unoptimized={project.thumbnail.endsWith(".gif")}
            className="object-cover"
            priority
          />
        </div>
      ) : (
        <div className="project-image-placeholder project-image-placeholder-large">
          <span>{project.category}</span>
          <strong>{project.title}</strong>
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tagId) => {
          const tag = getTagById(tagId);
          if (!tag) return null;
          const colors = categoryColors[tag.category];
          return (
            <TagPill
              key={tagId}
              label={tag.label}
              textClass={colors.text}
              bgClass={colors.bg}
              size="md"
            />
          );
        })}
      </div>

      <Section title="Problem">{project.problem}</Section>
      <Section title="Approach">{project.approach}</Section>
      <Section title="What I learned">{project.learned}</Section>

      {project.gallery && project.gallery.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
            Gallery
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.gallery.map((img) => (
              <div
                key={img.src}
                className="relative aspect-[4/3] overflow-hidden rounded-lg bg-bg-muted"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 20rem"
                  unoptimized={img.src.endsWith(".gif")}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3 pb-2">
        {project.privateSource && <p className="text-sm text-fg-muted">Source code is private.</p>}
        {(project.sources ?? (project.githubUrl ? [{ label: "GitHub", url: project.githubUrl }] : [])).map(source => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[color:var(--border)] px-3 py-2 text-sm text-fg hover:border-[color:var(--border-strong)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--fg)] transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
            {source.label}
          </a>
        ))}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-fg px-3 py-2 text-sm text-bg hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--fg)] transition-opacity"
          >
            <ExternalLink className="h-4 w-4" />
            Live demo
          </a>
        )}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: string }) {
  return (
    <section>
      <h3 className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-fg-muted leading-relaxed">{children}</p>
    </section>
  );
}
