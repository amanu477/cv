import { Mail, MapPin, Github } from "lucide-react";

const skillGroups = [
  { label: "Frontend",  value: "TypeScript, JavaScript, React, Next.js, HTML5, CSS3, Tailwind CSS" },
  { label: "Backend",   value: "Python, Django, Flask, Node.js, Express, REST APIs" },
  { label: "Databases", value: "PostgreSQL, MongoDB, MySQL, SQLite" },
  { label: "Tools",     value: "Git, GitHub, Docker, Linux, Vercel" },
];

const projects = [
  {
    name: "Gym-web",
    tech: "TypeScript, React, CSS3",
    url: "github.com/amanu477/Gym-web",
    desc: "Gym management and marketing website with class scheduling and trainer profiles.",
  },
  {
    name: "Adulis Food Complex",
    tech: "TypeScript, React, CSS3",
    url: "github.com/amanu477/Adulis-Food-Complex",
    desc: "Restaurant platform featuring menus, reservations, and online ordering.",
  },
  {
    name: "MedFinder",
    tech: "Python, JavaScript, HTML, CSS",
    url: "github.com/amanu477/medfinder",
    desc: "Medical and pharmacy finder application with a Python backend.",
  },
  {
    name: "Trade Horizon",
    tech: "Python, JavaScript, HTML, CSS",
    url: "github.com/amanu477/trade-horizon",
    desc: "Trading and financial insights platform with a Python-powered backend.",
  },
];

export function CV() {
  return (
    <div className="min-h-screen bg-white font-['Inter'] text-[#1c1c1c] px-12 py-10">
      <div className="max-w-[680px] mx-auto">

        {/* ── Header ── */}
        <header className="flex items-center gap-7 pb-7 border-b-2 border-[#1c1c1c]">
          <img
            src="/__mockup/images/profile.jpg"
            alt="Amanuel Bekuma"
            className="w-[88px] h-[88px] rounded-full object-cover object-top shrink-0"
            style={{ filter: "grayscale(8%)" }}
          />
          <div>
            <h1 className="text-[2.1rem] font-black tracking-tight leading-none text-[#111]">
              Amanuel Bekuma
            </h1>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.25em] text-[#1a6b5a] mt-2">
              Full Stack Developer
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-[11.5px] text-[#555]">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-[#1a6b5a]" />
                amanubekuma499@gmail.com
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#1a6b5a]" />
                Addis Ababa, Ethiopia
              </span>
              <span className="flex items-center gap-1.5">
                <Github className="w-3 h-3 text-[#1a6b5a]" />
                github.com/amanu477
              </span>
            </div>
          </div>
        </header>

        {/* ── Profile ── */}
        <section className="mt-6">
          <SectionHeading label="Profile" />
          <p className="mt-2.5 text-[12.5px] text-[#444] leading-relaxed">
            Full Stack Developer with a Bachelor's degree in Computer Science from ACT American College.
            Experienced in building end-to-end web applications using TypeScript, React, and Python.
            Delivered production projects across healthcare, fitness, food, and finance domains.
            Committed to clean, maintainable code and practical software solutions.
          </p>
        </section>

        {/* ── Technical Skills ── */}
        <section className="mt-6">
          <SectionHeading label="Technical Skills" />
          <div className="mt-2.5 space-y-1.5">
            {skillGroups.map((g) => (
              <div key={g.label} className="flex gap-3 text-[12.5px]">
                <span className="font-semibold text-[#111] w-[72px] shrink-0">{g.label}</span>
                <span className="text-[#444]">{g.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Projects ── */}
        <section className="mt-6">
          <SectionHeading label="Selected Projects" />
          <div className="mt-2.5 space-y-4">
            {projects.map((p, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between gap-4 flex-wrap">
                  <span className="font-semibold text-[12.5px] text-[#111]">{p.name}</span>
                  <span className="text-[10.5px] text-[#aaa] font-mono">{p.url}</span>
                </div>
                <p className="text-[11px] text-[#1a6b5a] font-medium mt-0.5">{p.tech}</p>
                <p className="text-[12px] text-[#555] leading-relaxed mt-0.5">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Experience ── */}
        <section className="mt-6">
          <SectionHeading label="Experience" />
          <div className="mt-2.5">
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <span className="font-semibold text-[12.5px] text-[#111]">Full Stack Developer</span>
              <span className="text-[11px] text-[#999]">2023 – Present</span>
            </div>
            <p className="text-[11px] text-[#1a6b5a] font-medium mt-0.5 mb-2">
              Freelance · Addis Ababa, Ethiopia
            </p>
            <ul className="space-y-1">
              {[
                "Designed and built 6+ web applications across healthcare, fitness, food, and finance sectors.",
                "Developed Python backends and TypeScript/React frontends with REST API integration.",
                "Managed full project lifecycle: requirements, development, deployment, and iteration.",
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-[12px] text-[#555] leading-relaxed">
                  <span className="mt-[7px] w-[3px] h-[3px] rounded-full bg-[#1a6b5a] shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Education ── */}
        <section className="mt-6">
          <SectionHeading label="Education" />
          <div className="mt-2.5 flex items-baseline justify-between flex-wrap gap-2">
            <div>
              <p className="font-semibold text-[12.5px] text-[#111]">
                Bachelor of Science in Computer Science
              </p>
              <p className="text-[11px] text-[#1a6b5a] font-medium mt-0.5">
                ACT American College · Ethiopia
              </p>
            </div>
            <span className="text-[11px] text-[#999]">Graduated</span>
          </div>
        </section>

        {/* ── Languages ── */}
        <section className="mt-6">
          <SectionHeading label="Languages" />
          <div className="mt-2.5 flex gap-8 text-[12.5px]">
            {[["Amharic", "Native"], ["English", "Professional"]].map(([lang, level]) => (
              <span key={lang}>
                <span className="font-semibold text-[#111]">{lang}</span>
                <span className="text-[#888] ml-2 text-[11px]">— {level}</span>
              </span>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-1">
      <h2 className="text-[10px] font-black uppercase tracking-[0.24em] text-[#1a6b5a] whitespace-nowrap">
        {label}
      </h2>
      <div className="flex-1 h-px bg-[#d8d8d8]" />
    </div>
  );
}
