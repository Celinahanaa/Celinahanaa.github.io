import { profile, projects } from "./data.js";
import { useEffect, useMemo, useRef, useState } from "react";
import foto from "./assets/foto.png";

const container = "mx-auto w-full px-5 lg:px-10";
const section = "scroll-mt-32 py-12 sm:scroll-mt-20 md:py-16";
const heading = "mb-6 text-2xl font-bold";
const link = "font-medium text-indigo-600 hover:underline";

function Kabut() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-[1] -my-20 h-40 bg-linear-to-b from-transparent via-white to-transparent blur-xl"
    />
  );
}

const handTags = [
  { label: "UI/UX", rotate: -10, position: "bottom-[34%] left-2 md:left-6" },
  { label: "Full Stack Dev", rotate: 6, position: "bottom-[22%] left-0 md:-left-8" },
  { label: "AI Engineer", rotate: -4, position: "bottom-[10%] left-4 md:left-10" },
];

function SkillTags() {
  return (
    <ul>
      {handTags.map((t, i) => (
        <li
          key={t.label}
          className={`tag-loop absolute flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs text-slate-700 shadow-lg md:px-5 md:py-3 md:text-base ${t.position}`}
          style={{ rotate: `${t.rotate}deg`, animationDelay: `${i * 0.4}s` }}
        >
          <span className="size-2 rounded-full bg-indigo-500" />
          {t.label}
        </li>
      ))}
    </ul>
  );
}

const abilities = [
  { icon: "UI", title: "UI/UX Design", desc: "Designing clean and easy-to-use interfaces." },
  { icon: "FS", title: "Full Stack Development", desc: "Building web apps with React, Laravel, Node.js, MySQL, and PostgreSQL." },
  { icon: "AI", title: "AI Engineer", desc: "Currently learning AI, with experience integrating an AI service." },
];

function Abilities() {
  const stats = [
    { value: projects.length, label: "Projects" },
    { value: new Set(projects.flatMap((p) => p.tags)).size, label: "Tools & Tech" },
  ];

  return (
    <section id="abilities" className={`${container} ${section}`}>
      <dl className="mb-12 flex flex-wrap justify-around gap-6 border-y border-slate-200 py-6">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <dd className="text-3xl font-bold">{s.value}</dd>
            <dt className="text-sm uppercase tracking-widest text-indigo-600">{s.label}</dt>
          </div>
        ))}
      </dl>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            The Abilities I Have and the Tools I Use
          </h2>
          <p className="max-w-md text-slate-600">
            Skills I use to build web applications and what I'm exploring next.          </p>
        </div>

        <ul className="space-y-3">
          {abilities.map((a) => (
            <li
              key={a.title}
              className="flex items-center gap-4 rounded-xl border border-transparent p-4 transition hover:border-slate-200 hover:bg-white hover:shadow-lg"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
                {a.icon}
              </span>
              <div>
                <h3 className="font-semibold">{a.title}</h3>
                <p className="text-sm text-slate-600">{a.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Gallery({ images, title }) {
  const shown = images.slice(0, 3);
  const tiga = shown.length === 3;

  return (
    <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden rounded-lg bg-slate-50">
      <div
        className={`absolute inset-3 grid gap-2 ${
          tiga
            ? "grid-cols-2 grid-rows-[2fr_1fr] sm:grid-cols-3 sm:grid-rows-2"
            : shown.length === 2
              ? "grid-cols-2 grid-rows-1 sm:grid-cols-3"
              : "grid-cols-1 grid-rows-1"
        }`}
      >
        {shown.map((src, i) => (
          <div
            key={src}
            className={`relative min-h-0 min-w-0 overflow-hidden rounded-md shadow ${
              i === 0 && tiga ? "col-span-2 sm:row-span-2" : ""
            } ${i === 0 && shown.length === 2 ? "sm:col-span-2" : ""}`}
          >
            <img
              src={src}
              alt={`Screenshot ${title} ${i + 1}`}
              className="absolute inset-0 size-full object-cover object-top"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const { title, period, description, tags, demo, repo, images } = project;
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg sm:p-5">
      {images?.length > 0 && <Gallery images={images} title={title} />}
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="min-w-0 text-lg font-semibold">{title}</h3>
        <span className="shrink-0 text-sm text-slate-500">{period}</span>
      </div>
      <p className="text-slate-600">{description}</p>
      <ul className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
            {t}
          </li>
        ))}
      </ul>
      {(demo || repo) && (
        <div className="mt-auto flex gap-4 pt-2">
          {demo && (
            <a href={demo} target="_blank" rel="noreferrer" className={link}>
              Demo
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className={link}>
              Code
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function App() {
  const fotoRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onScroll = () => {
      document.documentElement.style.setProperty("--y", window.scrollY);
      const sisa =
        document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const p = Math.min(Math.max(1 - sisa / 400, 0), 1);
      document.documentElement.style.setProperty("--p", p);
      if (fotoRef.current) {
        fotoRef.current.style.transform = `translateY(${Math.min(window.scrollY * 0.1, 40)}px)`;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [active, setActive] = useState("All");

  const allTags = useMemo(
    () => ["All", ...new Set(projects.flatMap((p) => p.tags))],
    []
  );

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.tags.includes(active)),
    [active]
  );

  const { linkedin, github, email } = profile.links;

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className={`${container} flex flex-wrap items-center justify-between gap-2 py-3 sm:py-4`}>
          <a href="#top" className="font-bold">
            {profile.name}
          </a>
          <nav className="flex items-center gap-3 text-sm text-slate-600 sm:gap-5">
            <a href="#projects" className="hover:text-indigo-600">Projects</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              download="CV-Celina-Hana.pdf"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
            >
              CV
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="overflow-hidden">
        <section className={`${container} relative isolate grid items-start gap-8 pt-8 pb-12 md:grid-cols-2 md:pb-24`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 right-0 -z-10 h-[30rem] w-full bg-[radial-gradient(100%_90%_at_100%_0%,rgb(165_180_252/0.65),rgb(186_230_253/0.38)_40%,transparent_75%)] md:h-[36rem]"
            style={{
              translate: "calc(var(--y, 0) * 1px) 0",
              opacity: "calc(1 - var(--y, 0) * 0.002)",
            }}
          />

          <div className="text-center md:pt-24 md:text-left">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-600">
              {profile.role}
            </p>
            <h1 className="mb-4 text-4xl font-bold sm:text-6xl">
              Hello, I'm {profile.name.split(" ")[0]}.
            </h1>
            <p className="mx-auto mb-8 max-w-xl text-base text-slate-600 sm:text-lg md:mx-0">
              {profile.tagline}
            </p>
            <a
              href="#projects"
              className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
            >
              My Projects
            </a>
          </div>

          <div ref={fotoRef} className="relative order-first md:order-last md:translate-x-16">
            <img
              src={foto}
              alt={`Photo of ${profile.name}`}
              className="foto-muncul ml-auto h-80 w-full translate-x-8 object-cover object-top [mask-image:linear-gradient(to_bottom,black_60%,transparent)] md:h-[400px] md:translate-x-0"
            />
            <SkillTags />
          </div>
        </section>

        <Abilities />

        <section id="projects" className={`${container} ${section}`}>
          <h2 className={heading}>Projects</h2>
          <div
            className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex-wrap lg:px-0"
            role="group"
            aria-label="Filter projects"
          >
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={active === tag}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-sm transition ${
                  active === tag
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-indigo-600"
                }`}
                onClick={() => setActive(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>

          <section id="contact" className={`${container} ${section} relative isolate`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-0 -z-10 hidden h-48 w-96 -translate-y-1/2 bg-[radial-gradient(var(--color-indigo-300)_1.5px,transparent_1.5px)] bg-size-[18px_18px] [mask-image:radial-gradient(ellipse_at_right,black,transparent_70%)] md:block"
              style={{
                transform: "translateX(calc((1 - var(--p, 1)) * 100%))",
                opacity: "var(--p, 1)",
              }}
            />
          <h2 className={heading}>Contact</h2>
          <p className="mb-4 text-slate-600">
            Have a project or opportunity? Come find me.
          </p>
          <div className="flex flex-wrap gap-5">
            {email && <a href={`mailto:${email}`} className={link}>Email</a>}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noreferrer" className={link}>
                LinkedIn
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noreferrer" className={link}>
                GitHub
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-sm text-slate-500">
        <div className={container}>
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </div>
  );
}