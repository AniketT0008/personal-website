"use client";

import { SystemDiagram } from "./SystemDiagram";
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
            <div><dt>Runs passed</dt><dd>2 of 3</dd></div>
            <div><dt>Commands per run</dt><dd>10,000</dd></div>
            <div><dt>Lines per full run</dt><dd>90,000</dd></div>
          </dl>
          <p>I wrote the firmware and the Python validation client. Each STATUS reply contains nine lines. I checked both the format and the board’s error counters.</p>
          <ul>
            <li>Original run <b>Pass · 139.093 s</b></li>
            <li>First repeat <b>Failed at reply 5,967</b></li>
            <li>Second repeat <b>Pass · 138.563 s</b></li>
          </ul>
          <details>
            <summary>What happened on the first repeat?</summary>
            <p>The first 5,966 replies passed. Reply 5,967 had all nine lines, but reported 70 receive drops. The later ERRORS query showed 290 drops, zero UART overruns and zero rejected messages. Both successful runs finished with all three error counters at zero.</p>
          </details>
          <details>
            <summary>How I’d investigate the drops</summary>
            <p>Each STATUS command generates nine lines of output. My hypothesis is that bytes already in flight after XOFF can fill the remaining receive space. I’d log peak queue depth and bytes arriving after XOFF, then repeat the same bursts with an earlier pause threshold.</p>
            <p>I’d compare three 10,000-command runs per setting for elapsed time, complete replies and zero error counts. Sequence numbers would also expose duplicate or missing replies that identical STATUS requests can hide. This test is still pending.</p>
          </details>
        </section>
      ) : project.id === "pcb-design-portfolio" ? (
        <section className="bench" aria-label="Digital PCB design log">
          <h3>Altium Designer · Digital exercises (not fabricated)</h3>
          <dl>
            <div><dt>Boards complete</dt><dd>5</dd></div>
            <div><dt>Layer count</dt><dd>2</dd></div>
            <div><dt>Shorts / unrouted</dt><dd>0</dd></div>
          </dl>
          <p>Every board below was captured, routed and DRC-checked in Altium Designer. Physical fabrication and bench testing are planned for the later flagship STM32 board.</p>
          <ul>
            <li><span><b>01 · Green LED Indicator</b></span><b>Gerbers · Drill · BOM exported</b></li>
            <li><span><b>02 · Three-LED Control (50 × 50 mm)</b></span><b>Custom symbols &amp; GND pour</b></li>
            <li><span><b>03 · USB-C to 3.3 V Supply</b></span><b>USB4135 · ESDA7P60 · TLV75533P</b></li>
            <li><span><b>04 · DC Motor Controller</b></span><b>AO3400A · B340AE-13 flyback</b></li>
            <li><span><b>05 · BME280 I²C Sensor (20 × 15 mm)</b></span><b>Top +3.3 V / Bottom GND plane</b></li>
          </ul>
          <details>
            <summary>What comes next</summary>
            <p>Phase 3 starts with a custom STM32 development board, followed by a buck converter, ESP32 board, CAN interface and a 4-layer robotics controller targeted for manufacturing and physical bring-up.</p>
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

      {project.teamNote && (
        <Section title="Team hackathon">{project.teamNote}</Section>
      )}
      {project.id === "pid-self-balancing-robot" && (
        <Section title="My contribution">I assembled the chassis, wired the IMU, ESP32 and motor driver, and troubleshot the hardware. AI generated the control firmware. The robot does not balance reliably.</Section>
      )}
      <Section title="Problem">{project.problem}</Section>
      <Section title="Approach">{project.approach}</Section>
      {project.id === "pid-self-balancing-robot" && (
        <section className="bench">
          <h3>How the controller responds</h3>
          <p>Pitch error = target angle − measured angle. The firmware adds three corrections and limits the output to ±255 before driving the wheels.</p>
          <ul>
            <li><span><b>P · Current tilt</b><br />A larger angle error calls for a stronger correction.</span></li>
            <li><span><b>I · Persistent tilt</b><br />The controller accumulates error over time and clamps the accumulator to ±50.</span></li>
            <li><span><b>D · Rate of change</b><br />The error slope provides damping but can amplify noisy readings.</span></li>
          </ul>
          <details>
            <summary>How I’d evaluate the tuning</summary>
            <p>I’d log pitch and motor commands for the same starting tilt, change one gain at a time and compare overshoot, settling time and saturation. The serial interface supports changing gains. I haven’t established a stable set of gains.</p>
          </details>
        </section>
      )}
      <SystemDiagram id={project.id} />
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
