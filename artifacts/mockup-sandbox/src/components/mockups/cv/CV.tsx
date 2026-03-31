import { Mail, MapPin, Github, ExternalLink, Code2, Database, Globe, Layers, GraduationCap } from "lucide-react";

const skills = {
  frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  backend: ["Python", "Node.js", "Django", "Flask", "REST APIs", "Express"],
  database: ["PostgreSQL", "MongoDB", "MySQL", "SQLite"],
  devops: ["Git", "GitHub", "Linux", "Vercel", "Docker"],
};

const projects = [
  {
    name: "Gym-web",
    description:
      "A full-featured gym management and marketing website with member management, class scheduling, and trainer profiles. Built with a modern TypeScript/React stack.",
    tech: ["TypeScript", "React", "CSS3", "HTML5"],
    url: "https://github.com/amanu477/Gym-web",
  },
  {
    name: "Adulis Food Complex",
    description:
      "A comprehensive restaurant and food complex platform featuring menus, reservations, and online ordering. A production-scale TypeScript application.",
    tech: ["TypeScript", "React", "CSS3"],
    url: "https://github.com/amanu477/Adulis-Food-Complex",
  },
  {
    name: "MedFinder",
    description:
      "A medical and pharmacy finder web application with a Python backend and interactive HTML/CSS/JS frontend. Helps users locate healthcare services and medicines.",
    tech: ["Python", "HTML5", "CSS3", "JavaScript"],
    url: "https://github.com/amanu477/medfinder",
  },
  {
    name: "Trade Horizon",
    description:
      "A trading and financial insights platform with a Python-powered backend, providing market data, analysis tools, and trade tracking for users.",
    tech: ["Python", "HTML5", "JavaScript", "CSS3"],
    url: "https://github.com/amanu477/trade-horizon",
  },
  {
    name: "Affiliate Project",
    description:
      "A full-stack affiliate marketing platform built in TypeScript. Features product listings, referral tracking, and user dashboards.",
    tech: ["TypeScript", "React", "CSS3"],
    url: "https://github.com/amanu477/affiliate-project",
  },
  {
    name: "Youth Community (youth-com)",
    description:
      "A community web application targeted at youth engagement, events, and networking. Built with TypeScript and a modern component architecture.",
    tech: ["TypeScript", "React", "HTML5"],
    url: "https://github.com/amanu477/youth-com",
  },
];

export function CV() {
  return (
    <div className="min-h-screen bg-[#0a0a10] text-white font-['Inter'] py-14 px-6">
      <div className="max-w-[820px] mx-auto">

        {/* Header */}
        <header className="mb-12 pb-10 border-b border-white/10">
          <div className="flex items-start justify-between flex-wrap gap-8">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#7c6fff]/70 mb-3">Curriculum Vitae</p>
              <h1 className="text-6xl font-black tracking-tight leading-none">
                <span className="text-white">Amanuel</span>
                <br />
                <span className="bg-gradient-to-r from-[#7c6fff] to-[#38bdf8] bg-clip-text text-transparent">Bekuma</span>
              </h1>
              <p className="text-white/50 text-base font-medium mt-4 tracking-wide">Full Stack Developer</p>
            </div>

            <div className="flex flex-col gap-3 text-sm mt-2">
              <a
                href="mailto:amanubekuma499@gmail.com"
                className="flex items-center gap-2.5 text-white/50 hover:text-[#7c6fff] transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-[#7c6fff]/10 border border-[#7c6fff]/20 flex items-center justify-center">
                  <Mail className="w-3.5 h-3.5 text-[#7c6fff]" />
                </span>
                amanubekuma499@gmail.com
              </a>
              <span className="flex items-center gap-2.5 text-white/50">
                <span className="w-7 h-7 rounded-lg bg-[#38bdf8]/10 border border-[#38bdf8]/20 flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
                </span>
                Addis Ababa, Ethiopia
              </span>
              <a
                href="https://github.com/amanu477"
                className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Github className="w-3.5 h-3.5 text-white/60" />
                </span>
                github.com/amanu477
              </a>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-8 p-5 rounded-xl bg-gradient-to-r from-[#7c6fff]/5 to-[#38bdf8]/5 border border-white/[0.06]">
            <p className="text-white/65 text-sm leading-relaxed">
              Passionate Full Stack Developer with a Bachelor's degree in Computer Science from Ethiopia.
              Experienced building production-grade web applications end-to-end — from React frontends
              to Python backends — with a strong portfolio spanning fitness, food, healthcare, and finance
              domains. Committed to clean code, scalable architecture, and delivering real user value.
            </p>
          </div>
        </header>

        {/* Skills */}
        <section className="mb-12">
          <SectionTitle icon={<Code2 className="w-3.5 h-3.5" />} label="Technical Skills" />
          <div className="grid grid-cols-2 gap-3 mt-5">
            <SkillGroup label="Frontend" items={skills.frontend} accent="#7c6fff" />
            <SkillGroup label="Backend" accent="#22d3ee" items={skills.backend} />
            <SkillGroup label="Databases" accent="#f59e0b" items={skills.database} />
            <SkillGroup label="DevOps & Tools" accent="#4ade80" items={skills.devops} />
          </div>
        </section>

        {/* Projects */}
        <section className="mb-12">
          <SectionTitle icon={<Globe className="w-3.5 h-3.5" />} label="Projects" />
          <div className="mt-5 grid gap-3">
            {projects.map((p, i) => (
              <div
                key={i}
                className="group border border-white/[0.07] rounded-xl p-5 bg-white/[0.02] hover:border-[#7c6fff]/30 hover:bg-white/[0.04] transition-all"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="font-semibold text-white text-sm">{p.name}</h3>
                  <a
                    href={p.url}
                    className="shrink-0 flex items-center gap-1.5 text-xs text-white/25 group-hover:text-[#7c6fff] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden group-hover:inline">View on GitHub</span>
                  </a>
                </div>
                <p className="text-white/45 text-xs leading-relaxed mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#7c6fff]/10 text-[#7c6fff]/80 border border-[#7c6fff]/15 tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mb-12">
          <SectionTitle icon={<Layers className="w-3.5 h-3.5" />} label="Experience" />
          <div className="mt-5">
            <div className="border border-white/[0.07] rounded-xl p-5 bg-white/[0.02]">
              <div className="flex items-start justify-between flex-wrap gap-2 mb-4">
                <div>
                  <h3 className="font-semibold text-white text-sm">Full Stack Developer</h3>
                  <p className="text-[#7c6fff] text-xs font-medium mt-0.5">Freelance / Independent Projects</p>
                </div>
                <div className="text-right">
                  <p className="text-white/35 text-xs">2023 — Present</p>
                  <p className="text-white/25 text-xs">Addis Ababa, Ethiopia</p>
                </div>
              </div>
              <ul className="space-y-2">
                {[
                  "Built 6+ full-stack web applications spanning healthcare, fitness, food, and finance sectors.",
                  "Developed scalable frontends using React and TypeScript alongside Python-powered backends.",
                  "Implemented REST APIs, database integrations, and responsive UI across multiple production projects.",
                  "Managed full project lifecycle from requirements gathering through deployment and iteration.",
                ].map((b, j) => (
                  <li key={j} className="flex items-start gap-2 text-white/50 text-xs leading-relaxed">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[#7c6fff] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-10">
          <SectionTitle icon={<GraduationCap className="w-3.5 h-3.5" />} label="Education" />
          <div className="mt-5 border border-white/[0.07] rounded-xl p-5 bg-white/[0.02]">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-semibold text-white text-sm">Bachelor of Science in Computer Science</h3>
                <p className="text-[#38bdf8] text-xs font-medium mt-0.5">Ethiopia</p>
              </div>
              <span className="text-white/30 text-xs">Graduated</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Data Structures", "Algorithms", "Software Engineering", "Databases", "Computer Networks", "Web Development"].map((c) => (
                <span key={c} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/35 border border-white/10">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Languages */}
        <section className="mb-10">
          <SectionTitle icon={<Database className="w-3.5 h-3.5" />} label="Languages" />
          <div className="mt-5 flex gap-4">
            {[
              { lang: "English", level: "Professional" },
              { lang: "Amharic", level: "Native" },
            ].map(({ lang, level }) => (
              <div key={lang} className="flex items-center gap-2.5 border border-white/[0.07] rounded-lg px-4 py-2.5 bg-white/[0.02]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7c6fff]" />
                <span className="text-sm text-white/70 font-medium">{lang}</span>
                <span className="text-xs text-white/30">{level}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-6 border-t border-white/[0.07] flex items-center justify-between text-white/20 text-[11px]">
          <span>Amanuel Bekuma · Full Stack Developer</span>
          <span>amanubekuma499@gmail.com · github.com/amanu477</span>
        </footer>
      </div>
    </div>
  );
}

function SectionTitle({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-6 h-6 rounded-md bg-[#7c6fff]/10 border border-[#7c6fff]/20 flex items-center justify-center text-[#7c6fff]">
        {icon}
      </span>
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">{label}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-2" />
    </div>
  );
}

function SkillGroup({ label, items, accent }: { label: string; items: string[]; accent: string }) {
  return (
    <div className="border border-white/[0.07] rounded-xl p-4 bg-white/[0.015]">
      <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: accent }}>
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((s) => (
          <span
            key={s}
            className="text-xs px-2 py-0.5 rounded bg-white/[0.04] text-white/45 border border-white/[0.06]"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
