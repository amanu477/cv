import { Mail, MapPin, Github } from "lucide-react";

const ACCENT = "#1a6b5a";

const skillGroups = [
  { label: "Frontend",  items: ["TypeScript", "React", "Next.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"] },
  { label: "Backend",   items: ["Python", "Django", "Flask", "Node.js", "Express", "REST APIs"] },
  { label: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite"] },
  { label: "Tools",     items: ["Git", "GitHub", "Docker", "Linux", "Vercel"] },
];

const projects = [
  {
    name: "Gym-web",
    tech: ["TypeScript", "React", "CSS3"],
    url: "github.com/amanu477/Gym-web",
    desc: "Gym management and marketing website with class scheduling and trainer profiles.",
  },
  {
    name: "Adulis Food Complex",
    tech: ["TypeScript", "React"],
    url: "github.com/amanu477/Adulis-Food-Complex",
    desc: "Restaurant platform featuring menus, reservations, and online ordering.",
  },
  {
    name: "MedFinder",
    tech: ["Python", "JavaScript", "HTML"],
    url: "github.com/amanu477/medfinder",
    desc: "Medical and pharmacy finder app with a Python backend and interactive frontend.",
  },
  {
    name: "Trade Horizon",
    tech: ["Python", "JavaScript"],
    url: "github.com/amanu477/trade-horizon",
    desc: "Trading and financial insights platform with a Python-powered backend.",
  },
];

export function CV() {
  return (
    <div className="min-h-screen bg-white font-['Inter'] text-[#1c1c1c]">

      {/* Top accent bar */}
      <div className="h-[4px] bg-[#1a6b5a]" />

      {/* ── Header ── */}
      <header className="bg-[#f7f8f6] border-b border-[#e8ebe8] px-10 py-8">
        <div className="max-w-[700px] mx-auto flex items-center gap-7">

          {/* Photo */}
          <div className="shrink-0 w-[96px] h-[96px] rounded-full overflow-hidden ring-[3px] ring-[#1a6b5a] ring-offset-2 ring-offset-[#f7f8f6]">
            <img
              src="/__mockup/images/profile.jpg"
              alt="Amanuel Bekuma"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Name block */}
          <div className="flex-1">
            <h1 className="text-[2rem] font-black tracking-tight leading-none text-[#111]">
              Amanuel Bekuma
            </h1>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.22em] mt-2"
              style={{ color: ACCENT }}
            >
              Full Stack Developer
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3.5 text-[11px] text-[#666]">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3 h-3" style={{ color: ACCENT }} />
                amanubekuma499@gmail.com
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3" style={{ color: ACCENT }} />
                Addis Ababa, Ethiopia
              </span>
              <span className="flex items-center gap-1.5">
                <Github className="w-3 h-3" style={{ color: ACCENT }} />
                github.com/amanu477
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <main className="px-10 py-8">
        <div className="max-w-[700px] mx-auto space-y-8">

          {/* Profile */}
          <section>
            <SectionHeading label="Profile" />
            <p className="text-[13px] text-[#4a4a4a] leading-relaxed mt-3">
              Full Stack Developer with a Bachelor's degree in Computer Science from ACT American College.
              Experienced in building end-to-end web applications using TypeScript, React, and Python.
              Delivered projects across healthcare, fitness, food, and finance. Focused on clean code,
              practical architecture, and real user value.
            </p>
          </section>

          {/* Skills */}
          <section>
            <SectionHeading label="Technical Skills" />
            <div className="mt-3 space-y-2.5">
              {skillGroups.map((g) => (
                <div key={g.label} className="flex items-start gap-3">
                  <span className="text-[11px] font-bold text-[#333] w-[72px] shrink-0 mt-0.5">{g.label}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] px-2 py-0.5 rounded-full border font-medium"
                        style={{ borderColor: "#c5dcd8", color: ACCENT, background: "#f0f7f5" }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <SectionHeading label="Selected Projects" />
            <div className="mt-3 space-y-4">
              {projects.map((p, i) => (
                <div key={i} className="flex gap-4">
                  <div
                    className="w-0.5 rounded-full shrink-0 mt-1"
                    style={{ background: "#c5dcd8", minHeight: "100%" }}
                  />
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-3 flex-wrap">
                      <span className="font-semibold text-[13px] text-[#111]">{p.name}</span>
                      <span className="text-[10px] text-[#aaa] font-mono">{p.url}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-1.5 py-0.5 rounded font-semibold"
                          style={{ background: "#1a6b5a18", color: ACCENT }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="text-[12px] text-[#555] leading-relaxed mt-1">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <SectionHeading label="Experience" />
            <div className="mt-3 flex gap-4">
              <div
                className="w-0.5 rounded-full shrink-0"
                style={{ background: "#c5dcd8", minHeight: "100%" }}
              />
              <div className="flex-1">
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                  <span className="font-semibold text-[13px] text-[#111]">Full Stack Developer</span>
                  <span className="text-[11px] text-[#aaa]">2023 – Present</span>
                </div>
                <p className="text-[11px] font-semibold mt-0.5 mb-2" style={{ color: ACCENT }}>
                  Freelance · Addis Ababa, Ethiopia
                </p>
                <ul className="space-y-1.5">
                  {[
                    "Built 6+ production web applications across multiple industries.",
                    "Developed Python backends and TypeScript/React frontends with REST API integration.",
                    "Managed full project lifecycle from planning through deployment and iteration.",
                  ].map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-[#555] leading-relaxed">
                      <span className="mt-[6px] w-1 h-1 rounded-full shrink-0" style={{ background: ACCENT }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Education */}
          <section>
            <SectionHeading label="Education" />
            <div className="mt-3 flex gap-4">
              <div
                className="w-0.5 rounded-full shrink-0"
                style={{ background: "#c5dcd8", minHeight: "40px" }}
              />
              <div className="flex-1 flex items-baseline justify-between flex-wrap gap-2">
                <div>
                  <p className="font-semibold text-[13px] text-[#111]">Bachelor of Science in Computer Science</p>
                  <p className="text-[11px] font-semibold mt-0.5" style={{ color: ACCENT }}>ACT American College · Ethiopia</p>
                </div>
                <span className="text-[11px] text-[#aaa]">Graduated</span>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section>
            <SectionHeading label="Languages" />
            <div className="mt-3 flex gap-6">
              {[["Amharic", "Native"], ["English", "Professional"]].map(([lang, level]) => (
                <div key={lang} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: ACCENT }} />
                  <span className="text-[13px] font-semibold text-[#222]">{lang}</span>
                  <span className="text-[11px] text-[#999]">— {level}</span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Bottom accent bar */}
      <div className="h-[4px] bg-[#1a6b5a] mt-8" />
    </div>
  );
}

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: ACCENT }} />
      <h2 className="text-[10px] font-black uppercase tracking-[0.22em] text-[#222]">{label}</h2>
      <div className="flex-1 h-px bg-[#e4e8e6]" />
    </div>
  );
}
