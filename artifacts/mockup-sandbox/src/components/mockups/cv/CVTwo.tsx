import { Mail, MapPin, Github, Circle } from "lucide-react";

const skillGroups = [
  { label: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { label: "Backend", items: ["Python", "Django", "Node.js", "Express", "REST APIs"] },
  { label: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
  { label: "Tools", items: ["Git", "GitHub", "Docker", "Linux", "Vercel"] },
];

const projects = [
  {
    name: "Gym-web",
    tech: "TypeScript · React",
    url: "github.com/amanu477/Gym-web",
    desc: "Gym management and marketing website with class scheduling and trainer profiles.",
  },
  {
    name: "Adulis Food Complex",
    tech: "TypeScript · React",
    url: "github.com/amanu477/Adulis-Food-Complex",
    desc: "Restaurant platform with menus, reservations, and online ordering.",
  },
  {
    name: "MedFinder",
    tech: "Python · JavaScript",
    url: "github.com/amanu477/medfinder",
    desc: "Medical and pharmacy finder app with a Python backend.",
  },
  {
    name: "Trade Horizon",
    tech: "Python · JavaScript",
    url: "github.com/amanu477/trade-horizon",
    desc: "Trading and financial insights platform with Python-powered market tracking.",
  },
];

export function CVTwo() {
  return (
    <div className="min-h-screen flex font-['Inter'] text-[#1a1a2e] bg-white">

      {/* ── Left Sidebar ── */}
      <aside className="w-[230px] shrink-0 bg-[#1a1a2e] flex flex-col items-center px-6 py-10 text-white">

        {/* Photo */}
        <div className="w-[110px] h-[110px] rounded-full overflow-hidden ring-4 ring-[#e9a84c] ring-offset-4 ring-offset-[#1a1a2e] mb-4">
          <img
            src="/__mockup/images/profile.jpg"
            alt="Amanuel Bekuma"
            className="w-full h-full object-cover object-top scale-110"
          />
        </div>

        {/* Name + title */}
        <h1 className="text-lg font-black text-center leading-tight mt-2">Amanuel Bekuma</h1>
        <div className="mt-1.5 px-3 py-1 bg-[#e9a84c] rounded-full">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a2e]">Full Stack Dev</p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-6" />

        {/* Contact */}
        <div className="w-full space-y-3">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#e9a84c] mb-2">Contact</p>
          <div className="flex items-start gap-2 text-[11px] text-white/70">
            <Mail className="w-3 h-3 text-[#e9a84c] mt-0.5 shrink-0" />
            <span className="break-all">amanubekuma499@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-white/70">
            <MapPin className="w-3 h-3 text-[#e9a84c] shrink-0" />
            <span>Addis Ababa, Ethiopia</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-white/70">
            <Github className="w-3 h-3 text-[#e9a84c] shrink-0" />
            <span>github.com/amanu477</span>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-6" />

        {/* Skills */}
        <div className="w-full space-y-4">
          {skillGroups.map((g) => (
            <div key={g.label}>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#e9a84c] mb-2">{g.label}</p>
              <div className="flex flex-wrap gap-1">
                {g.items.map((s) => (
                  <span key={s} className="text-[10px] px-1.5 py-0.5 bg-white/8 text-white/60 border border-white/10 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-6" />

        {/* Languages */}
        <div className="w-full">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#e9a84c] mb-2">Languages</p>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-white/70">
              <span>Amharic</span><span className="text-[#e9a84c] text-[10px]">Native</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-white/70">
              <span>English</span><span className="text-[#e9a84c] text-[10px]">Professional</span>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Right Main Content ── */}
      <main className="flex-1 bg-[#f8f8f6] px-8 py-10 space-y-7 overflow-hidden">

        {/* Profile */}
        <section>
          <SideHeading label="Profile" />
          <p className="text-xs text-[#555] leading-relaxed mt-2.5">
            Full Stack Developer with a Bachelor's degree in Computer Science from ACT American College.
            Proficient in building end-to-end web applications using TypeScript, React, Python, and modern
            backend frameworks. Delivered multiple projects across healthcare, fitness, food, and finance.
            Focused on clean architecture and reliable software.
          </p>
        </section>

        {/* Experience */}
        <section>
          <SideHeading label="Experience" />
          <div className="mt-2.5">
            <div className="flex items-baseline justify-between flex-wrap gap-1 mb-0.5">
              <span className="font-bold text-sm text-[#1a1a2e]">Full Stack Developer</span>
              <span className="text-[11px] text-[#999]">2023 – Present</span>
            </div>
            <p className="text-[11px] font-semibold text-[#e9a84c] mb-2">Freelance · Addis Ababa, Ethiopia</p>
            <ul className="space-y-1.5">
              {[
                "Built 6+ production web applications across multiple industries.",
                "Developed Python backends and TypeScript/React frontends with REST API integration.",
                "Managed full project lifecycle from planning through deployment and iteration.",
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#555] leading-relaxed">
                  <Circle className="w-1.5 h-1.5 fill-[#e9a84c] text-[#e9a84c] mt-1 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section>
          <SideHeading label="Selected Projects" />
          <div className="mt-2.5 space-y-3.5">
            {projects.map((p, i) => (
              <div key={i} className="bg-white rounded-lg px-4 py-3 shadow-[0_1px_4px_rgba(0,0,0,0.07)]">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <span className="font-bold text-xs text-[#1a1a2e]">{p.name}</span>
                  <span className="text-[10px] text-[#bbb] font-mono">{p.url}</span>
                </div>
                <p className="text-[11px] font-semibold text-[#e9a84c] mt-0.5">{p.tech}</p>
                <p className="text-[11px] text-[#666] leading-relaxed mt-0.5">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <SideHeading label="Education" />
          <div className="mt-2.5 bg-white rounded-lg px-4 py-3 shadow-[0_1px_4px_rgba(0,0,0,0.07)] flex items-baseline justify-between flex-wrap gap-2">
            <div>
              <p className="font-bold text-xs text-[#1a1a2e]">BSc in Computer Science</p>
              <p className="text-[11px] font-semibold text-[#e9a84c] mt-0.5">ACT American College · Ethiopia</p>
            </div>
            <span className="text-[11px] text-[#999]">Graduated</span>
          </div>
        </section>

      </main>
    </div>
  );
}

function SideHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-1 h-4 rounded-full bg-[#e9a84c] shrink-0" />
      <h2 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1a1a2e]">{label}</h2>
      <div className="flex-1 h-px bg-[#e0e0e0]" />
    </div>
  );
}
