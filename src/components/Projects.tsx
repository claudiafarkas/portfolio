import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { projects, type Project, type ProjectKind } from "../data";

const filters: { id: "all" | ProjectKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "hackathon", label: "Hackathons" },
  { id: "research", label: "Research" },
  { id: "project", label: "Projects" },
];

const extensions = ["png", "jpg", "jpeg", "webp"];
const nudges = ["0px", "8px", "3px", "10px", "2px", "7px", "4px", "6px"];
const rotations = [-1.1, 0.8, -0.4, 1, 0.6, -0.9, 0.3, -0.6];

function ProjectImage({
  id,
  src,
  alt,
  large = false,
}: {
  id: string;
  src?: string;
  alt: string;
  large?: boolean;
}) {
  const candidates = src
    ? [src, ...extensions.map((ext) => `/assets/${id}_image.${ext}`)]
    : extensions.map((ext) => `/assets/${id}_image.${ext}`);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const missing = index >= candidates.length;

  if (missing) return null;

  return (
    <span className={large ? "shot-frame shot-frame-large" : "shot-frame"} hidden={!ready}>
      <img
        className={large ? "shot shot-large" : "shot"}
        src={candidates[index]}
        alt={alt}
        onLoad={() => setReady(true)}
        onError={() => {
          setReady(false);
          setIndex((current) => current + 1);
        }}
      />
    </span>
  );
}

type Origin = { dx: number; dy: number };
type Phase = "from" | "open";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | ProjectKind>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [origin, setOrigin] = useState<Origin>({ dx: 0, dy: 0 });
  const [phase, setPhase] = useState<Phase>("from");
  const [slide, setSlide] = useState<"next" | "prev" | null>(null);
  const [glider, setGlider] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const closeTimer = useRef<number | null>(null);
  const closing = useRef(false);
  const fieldRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(
    () => projects.filter((project) => filter === "all" || project.kind === filter),
    [filter],
  );
  const openIndex = visible.findIndex((project) => project.id === openId);
  const openProject = openIndex >= 0 ? visible[openIndex] : null;

  useLayoutEffect(() => {
    const measure = () => {
      const root = filtersRef.current;
      const active = root?.querySelector<HTMLElement>("button.on");
      if (!root || !active) return;
      const rootBox = root.getBoundingClientRect();
      const box = active.getBoundingClientRect();
      setGlider({
        x: box.left - rootBox.left,
        y: box.top - rootBox.top,
        w: box.width,
        h: box.height,
      });
    };
    measure();
    const root = filtersRef.current;
    const observer = new ResizeObserver(measure);
    if (root) observer.observe(root);
    root?.querySelectorAll("button").forEach((button) => observer.observe(button));
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [filter]);

  useEffect(() => {
    if (openId && !visible.some((project) => project.id === openId)) {
      closing.current = false;
      setOpenId(null);
    }
  }, [openId, visible]);

  useEffect(() => {
    if (!openProject) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [openProject, openIndex, visible]);

  function originFrom(element: HTMLElement): Origin {
    const rect = element.getBoundingClientRect();
    return {
      dx: rect.left + rect.width / 2 - window.innerWidth / 2,
      dy: rect.top + rect.height / 2 - window.innerHeight / 2,
    };
  }

  function clearClose() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function changeFilter(next: "all" | ProjectKind) {
    if (next === filter) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const field = fieldRef.current;
    const before = new Map<string, DOMRect>();
    if (!reduce && field) {
      field.querySelectorAll<HTMLElement>(".card").forEach((card) => {
        const id = card.dataset.project;
        if (id) before.set(id, card.getBoundingClientRect());
      });
    }
    setFilter(next);
    if (reduce || !field) return;
    requestAnimationFrame(() => {
      field.querySelectorAll<HTMLElement>(".card").forEach((card) => {
        const id = card.dataset.project ?? "";
        const prev = before.get(id);
        const nudge = getComputedStyle(card).getPropertyValue("--nudge").trim() || "0px";
        const rot = getComputedStyle(card).getPropertyValue("--rot").trim() || "0deg";
        const rest = `translateY(${nudge}) rotate(${rot})`;
        if (!prev) {
          card.animate(
            [
              { opacity: 0, transform: `translateY(16px) rotate(${rot})` },
              { opacity: 1, transform: rest },
            ],
            { duration: 380, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
          );
          return;
        }
        const nextBox = card.getBoundingClientRect();
        const dx = prev.left - nextBox.left;
        const dy = prev.top - nextBox.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        card.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) translateY(${nudge}) rotate(${rot})` },
            { transform: rest },
          ],
          { duration: 460, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
        );
      });
    });
  }

  function openFrom(project: Project, element: HTMLElement) {
    clearClose();
    closing.current = false;
    setSlide(null);
    setOrigin(originFrom(element));
    setPhase("from");
    setOpenId(project.id);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase("open"));
    });
  }

  function step(direction: 1 | -1) {
    if (visible.length < 2 || openIndex < 0) return;
    clearClose();
    const next = (openIndex + direction + visible.length) % visible.length;
    setSlide(direction === 1 ? "next" : "prev");
    setOrigin({ dx: 0, dy: 0 });
    setPhase("open");
    setOpenId(visible[next].id);
  }

  function close() {
    if (!openId) return;
    if (closing.current) {
      clearClose();
      closing.current = false;
      setOpenId(null);
      return;
    }
    const tile = document.querySelector<HTMLElement>(`[data-project="${openId}"]`);
    if (tile) setOrigin(originFrom(tile));
    closing.current = true;
    setSlide(null);
    setPhase("from");
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      closing.current = false;
      setOpenId(null);
    }, 420);
  }

  return (
    <section id="projects" className="projects">
      <div className="section-intro">
        <h2>Projects</h2>
        <p>Hackathons, research, and things I’ve built on my own.</p>
        <div className="filters" aria-label="Filter projects" ref={filtersRef}>
          <span
            className="filter-glider"
            style={{
              width: glider.w,
              height: glider.h,
              transform: `translate(${glider.x}px, ${glider.y}px)`,
            }}
          />
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              className={filter === item.id ? "on" : undefined}
              onClick={() => changeFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="field" ref={fieldRef}>
        {visible.map((project, index) => (
          <article
            key={project.id}
            className="card"
            data-project={project.id}
            style={
              {
                "--rot": `${rotations[index % rotations.length]}deg`,
                "--nudge": nudges[index % nudges.length],
                "--depth": 0.45 + (index % 3) * 0.2,
                "--delay": `${(index % 5) * 0.35}s`,
              } as React.CSSProperties
            }
          >
            <button type="button" className="face" onClick={(event) => openFrom(project, event.currentTarget)}>
              <p className="eyebrow">{project.eyebrow}</p>
              <h3>{project.title}</h3>
              <p className="summary">{project.summary}</p>
              <ProjectImage id={project.id} src={project.image} alt="" />
            </button>
          </article>
        ))}
      </div>

      {openProject ? (
        <div className="lightbox" role="presentation" onClick={close}>
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close"
            autoFocus
            onClick={(event) => {
              event.stopPropagation();
              close();
            }}
          >
            ×
          </button>
          {visible.length > 1 ? (
            <button
              type="button"
              className="carousel-arrow prev"
              aria-label="Previous project"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
            >
              <span aria-hidden="true">‹</span>
            </button>
          ) : null}

          <article
            key={openProject.id}
            className={`lightbox-card${phase === "open" ? " open" : ""}${slide ? ` slide-${slide}` : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label={openProject.title}
            style={
              {
                "--dx": phase === "open" ? "0px" : `${origin.dx}px`,
                "--dy": phase === "open" ? "0px" : `${origin.dy}px`,
              } as React.CSSProperties
            }
            onClick={(event) => event.stopPropagation()}
          >
            <p className="eyebrow">{openProject.eyebrow}</p>
            <h3>{openProject.title}</h3>
            <p className="summary">{openProject.summary}</p>
            <ProjectImage id={openProject.id} src={openProject.image} alt={openProject.title} large />
            <p className="lightbox-detail">{openProject.detail}</p>
            <p className="card-links">
              {openProject.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </p>
          </article>

          {visible.length > 1 ? (
            <button
              type="button"
              className="carousel-arrow next"
              aria-label="Next project"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
            >
              <span aria-hidden="true">›</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
