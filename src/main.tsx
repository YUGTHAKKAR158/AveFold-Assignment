import { createRoot } from "react-dom/client";
import { useState, useRef, useLayoutEffect } from "react";
import { motion, MotionConfig } from "motion/react";
import { Moon, Sun, ArrowRight, ArrowLeft } from "lucide-react";
import "@fontsource-variable/manrope";
import "./style.css";
import Avatar from "./Avatar";
import Landscape from "./Landscape";
import Contact from "./Contact";
import { Logo, Portfolio, SkillModal } from "./Work";
import { profile, skills, type Skill } from "./data";

function ThemeToggle() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.dark === "true",
  );
  function toggle() {
    document.documentElement.dataset.dark = String(!dark);
    document.querySelector<HTMLMetaElement>("meta[name=theme-color]")!.content =
      dark ? "#f2f5f1" : "#071e20";
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      /* Session-only preference */
    }
    setDark(!dark);
  }
  return (
    <button
      className="theme"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
    >
      <motion.span
        key={String(dark)}
        initial={{ rotate: -65 }}
        animate={{ rotate: 0 }}
      >
        {dark ? <Sun /> : <Moon />}
      </motion.span>
    </button>
  );
}

function App() {
  const [back, flip] = useState(false);
  const [selected, select] = useState<Skill | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const explore = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);
  const startHeight = useRef<number | null>(null);
  const startScroll = useRef(0);
  const profileScroll = useRef(0);

  function turn() {
    // Capture the current frame, including a partially completed flip.
    startHeight.current = card.current!.offsetHeight;
    startScroll.current = window.scrollY;
    if (!back) profileScroll.current = startScroll.current;
    flip(!back);
  }

  useLayoutEffect(() => {
    const element = card.current;
    const from = startHeight.current;
    if (!element || from === null) return;
    startHeight.current = null;
    const to = element.offsetHeight;
    const target = back ? heading.current : explore.current;
    target?.focus({ preventScroll: true });
    const origin = startScroll.current;
    const destination = back ? 0 : profileScroll.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, destination);
      return;
    }
    const animation = element.animate(
      [{ height: from + "px" }, { height: to + "px" }],
      { duration: 850, easing: "cubic-bezier(0.42, 0, 0.58, 1)" },
    );
    // Measuring the shorter face can clamp scrollY. Restore it before paint,
    // then follow the same eased progress as the rotating card.
    let frame = 0;
    function follow() {
      const progress = animation.effect?.getComputedTiming().progress ?? 1;
      window.scrollTo(0, origin + (destination - origin) * progress);
      if (progress < 1) frame = requestAnimationFrame(follow);
    }
    function stop() {
      cancelAnimationFrame(frame);
    }
    if (origin !== destination) follow();
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("wheel", stop, { passive: true });
    return () => {
      stop();
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("wheel", stop);
      animation.cancel();
    };
  }, [back]);
  return (
    <main>
      <div className="stage">
        <article ref={card} className={back ? "flipped" : ""}>
          <div className="face front" inert={back}>
            <Landscape />
            <ThemeToggle />
            <Avatar />
            <div className="body">
              <span className="availability">{profile.availability}</span>
              <h1>{profile.name}</h1>
              <strong>{profile.role}</strong>
              <p className="bio">{profile.bio}</p>
              {[skills.slice(0, 3), skills.slice(3)].map((row, i) => (
                <div
                  className="skills"
                  role="group"
                  aria-label={i ? "Complementary skills" : "Primary skills"}
                  key={i}
                >
                  {row.map((skill) => (
                    <button
                      key={skill.name}
                      aria-haspopup="dialog"
                      onClick={(e) => {
                        opener.current = e.currentTarget;
                        select(skill);
                      }}
                    >
                      <Logo name={skill.name} />
                      {skill.name}
                    </button>
                  ))}
                </div>
              ))}
              <Contact />
              <button ref={explore} className="turn" onClick={turn}>
                Explore My Work <ArrowRight />
              </button>
            </div>
          </div>
          <div className="face back" inert={!back}>
            <h2 ref={heading} tabIndex={-1}>
              Explore My Work
            </h2>
            <Portfolio />
            <button className="turn" onClick={turn}>
              <ArrowLeft />
              Back to Profile
            </button>
          </div>
        </article>
      </div>
      {selected && (
        <SkillModal
          skill={selected}
          close={() => {
            select(null);
            opener.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>,
);
