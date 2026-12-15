import { useEffect, useRef, useState } from "react";
import { skillGroups, timeline } from "../data";
import { Cloud } from "./Plants";

export default function Resume() {
  const [pinned, setPinned] = useState<string | null>(null);
  const [openAll, setOpenAll] = useState(false);
  const [activeId, setActiveId] = useState(timeline[0]?.id ?? "");
  const items = useRef(new Map<string, HTMLLIElement>());

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPinned(null);
        setOpenAll(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const nodes = [...items.current.values()];
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = hit?.target.getAttribute("data-entry");
        if (id) setActiveId(id);
      },
      { rootMargin: "-38% 0px -42% 0px", threshold: [0.25, 0.55, 0.85] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="resume" className="resume">
      <h2>Resume</h2>
      <button
        type="button"
        className="open-all"
        aria-pressed={openAll}
        onClick={() => setOpenAll((current) => !current)}
      >
        {openAll ? "Close all" : "Open all"}
      </button>
      <Cloud className="cloud-resume" />
      <div className="timeline drift-layer" data-speed="0.4">
        <span className="year year-top">2026</span>
        <span className="spine" aria-hidden="true" />
        <span className="year year-bottom">2018</span>
        <ol>
          {timeline.map((entry) => {
            const open = openAll || pinned === entry.id;
            const active = activeId === entry.id;
            return (
              <li
                key={entry.id}
                data-entry={entry.id}
                ref={(node) => {
                  if (node) items.current.set(entry.id, node);
                  else items.current.delete(entry.id);
                }}
                className={`entry ${entry.side}${open ? " open" : ""}${active ? " active" : ""}`}
              >
                <span className="arm" aria-hidden="true" />
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() =>
                    setPinned((current) => (current === entry.id ? null : entry.id))
                  }
                >
                  <h3>{entry.title}</h3>
                  <p className="place">{entry.place}</p>
                  <p className="when">{entry.when}</p>
                </button>
                <div className="detail">
                  <div className="detail-inner">
                    <ul>
                      {entry.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="skills">
        <h3>Tools and methods</h3>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h4>{group.label}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
