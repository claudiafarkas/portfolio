import { useEffect, useState } from "react";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Resume from "./components/Resume";

const sections = ["home", "projects", "resume", "contact"] as const;
type Theme = "light" | "dark";

function initialTheme(): Theme {
  if (document.documentElement.dataset.theme === "dark") return "dark";
  if (document.documentElement.dataset.theme === "light") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [active, setActive] = useState<(typeof sections)[number]>("home");
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    const nodes = sections
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id as (typeof sections)[number]);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    const apply = () => {
      const view = window.innerHeight;
      document.documentElement.style.setProperty("--sky", String(Math.round(window.scrollY * 0.08)));
      document.querySelectorAll<HTMLElement>(".drift-layer").forEach((layer) => {
        const speed = Number(layer.dataset.speed ?? "0.5");
        const rect = layer.getBoundingClientRect();
        const progress = (view - rect.top) / (view + rect.height);
        const shift = Math.max(-14, Math.min(14, (0.5 - progress) * speed * 28));
        layer.style.setProperty("--parallax", `${shift.toFixed(1)}px`);
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="sky" aria-hidden="true" />
      <a className="skip" href="#home">
        Skip to content
      </a>
      <header className={scrolled ? "nav scrolled" : "nav"}>
        <a className="brand" href="#home">
          CF
        </a>
        <nav aria-label="Sections">
          <button
            type="button"
            className="theme-toggle"
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M16.5 14.2A6.2 6.2 0 0 1 9.8 7.5 6.4 6.4 0 1 0 16.5 14.2Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
          <a href="#projects" aria-current={active === "projects" ? "true" : undefined}>
            Projects
          </a>
          <a href="#resume" aria-current={active === "resume" ? "true" : undefined}>
            Resume
          </a>
          <a href="#contact" aria-current={active === "contact" ? "true" : undefined}>
            Contact
          </a>
        </nav>
      </header>
      <main>
        <Hero />
        <Projects />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
