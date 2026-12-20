import { useRef, useEffect } from "react";
import {
  BriefcaseBusiness,
  ExternalLink,
  Lock,
  Wallet,
  Terminal,
  AudioLines,
  X,
} from "lucide-react";
import {
  siReact,
  siNodedotjs,
  siPython,
  siTypescript,
  siLanggraph,
} from "simple-icons";
import {
  experience,
  projects,
  repositories,
  portfolio,
  type ProjectID,
  type Skill,
} from "./data";

const logos: Record<string, string> = {
  "React.js": siReact.path,
  Python: siPython.path,
  "Node.js": siNodedotjs.path,
  TypeScript: siTypescript.path,
  LangGraph: siLanggraph.path,
};
export function Logo({ name }: { name: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="logo"
      fill="currentColor"
    >
      <path d={logos[name]} />
    </svg>
  );
}

function Repository({ id }: { id: ProjectID }) {
  const { url, visibility } = repositories[id];
  if (visibility === "public" && url)
    return (
      <a className="repo" href={url} target="_blank" rel="noopener noreferrer">
        View Project <ExternalLink />
      </a>
    );
  return (
    <span className="repo">
      {visibility === "private" ? (
        <>
          <Lock />
          Private Repository
        </>
      ) : (
        "Repository unavailable"
      )}
    </span>
  );
}

function Project({ id, skill }: { id: ProjectID; skill?: Skill }) {
  const project = projects[id];
  return (
    <>
      <h3>{project.title}</h3>
      <p>{skill?.desc ?? project.desc}</p>
      <div className="tags">
        {(skill?.tags ?? project.tags).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <Repository id={id} />
    </>
  );
}

export function Portfolio() {
  return (
    <>
      <section className="experience" aria-labelledby="experience-heading">
        <h3 id="experience-heading">
          <BriefcaseBusiness />
          Experience
        </h3>
        <h4>{experience.role}</h4>
        <div className="company">
          {experience.company} <span>{experience.dates}</span>
        </div>
        <p>{experience.summary}</p>
        <div className="tags">
          {experience.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>
      <h3 className="projects-title">Featured projects</h3>
      <div className="work">
        {portfolio.map((id, i) => {
          const Icon = [Terminal, Wallet, AudioLines][i];
          return (
            <section key={id}>
              <div className="number">
                <Icon />0{i + 1}
              </div>
              <div>
                <Project id={id} />
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

export function SkillModal({
  skill,
  close,
}: {
  skill: Skill;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  function dismiss() {
    const dialog = ref.current!;
    if (dialog.classList.contains("leaving")) return;
    dialog.classList.add("leaving");
    Promise.allSettled(dialog.getAnimations().map((a) => a.finished)).then(() =>
      dialog.close(),
    );
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby="skill-title"
      onClose={close}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const controls =
          e.currentTarget.querySelectorAll<HTMLElement>("button,a");
        const first = controls[0],
          last = controls[controls.length - 1];
        if (document.activeElement === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }}
    >
      <div className="details">
        <button className="close" aria-label="Close details" onClick={dismiss}>
          <X />
        </button>
        <h2 id="skill-title">
          <Logo name={skill.name} />
          {skill.name}
        </h2>
        <p>{skill.exp}</p>
        <section>
          <small>Featured project</small>
          <Project id={skill.id} skill={skill} />
        </section>
      </div>
    </dialog>
  );
}
