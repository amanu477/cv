import { Mail, MapPin, Github } from "lucide-react";

const topProjects = [
  {
    name: "Gym-web",
    tech: "TypeScript · React · CSS3",
    url: "github.com/amanu477/Gym-web",
    desc: "Full-featured gym management and marketing website with class scheduling and trainer profiles.",
  },
  {
    name: "Adulis Food Complex",
    tech: "TypeScript · React · CSS3",
    url: "github.com/amanu477/Adulis-Food-Complex",
    desc: "Restaurant platform featuring menus, reservations, and online ordering.",
  },
  {
    name: "MedFinder",
    tech: "Python · HTML · CSS · JavaScript",
    url: "github.com/amanu477/medfinder",
    desc: "Medical and pharmacy finder with a Python backend, helping users locate healthcare services.",
  },
  {
    name: "Trade Horizon",
    tech: "Python · JavaScript · HTML · CSS",
    url: "github.com/amanu477/trade-horizon",
    desc: "Trading and financial insights platform with a Python-powered backend and market tracking.",
  },
];

export function CV() {
  return (
    <div className="min-h-screen bg-[#f2f3f5] font-['Inter'] text-[#1a1a1a]">

      {/* ── Colored Header Banner ── */}
      <header className="bg-[#1b2a4a] px-10 py-8">
        <div className="max-w-[720px] mx-auto flex items-center gap-8">

          {/* Photo — circular with accent ring */}
          <div className="shrink-0 relative">
            <div className="w-[90px] h-[90px] rounded-full ring-4 ring-[#4a7fd4] ring-offset-2 ring-offset-[#1b2a4a] overflow-hidden">
              <img
                src="/__mockup/images/profile.jpg"
                alt="Amanuel Bekuma"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Name + title + contact */}
          <div className="flex-1">
            <h1 className="text-3xl font-black text-white tracking-tight leading-tight">
              Amanuel Bekuma
            </h1>
            <p className="text-[#7eaadf] font-semibold text-sm mt-1 tracking-widest uppercase">
              Full Stack Developer
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3 text-xs text-[#a8bfd6]">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-[#4a7fd4]" />
                amanubekuma499@gmail.com
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#4a7fd4]" />
                Addis Ababa, Ethiopia
              </span>
              <span className="flex items-center gap-1.5">
                <Github className="w-3 h-3 text-[#4a7fd4]" />
                github.com/amanu477
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Thin accent strip ── */}
      <div className="h-1 bg-gradient-to-r from-[#4a7fd4] via-[#7eaadf] to-[#c8daf5]" />

      {/* ── Main Content ── */}
      <main className="bg-white px-10 py-8">
        <div className="max-w-[720px] mx-auto space-y-7">

          {/* Profile */}
          <section>
            <SectionHeading label="Profile" />
            <p className="text-sm text-[#444] leading-relaxed mt-2">
              Full Stack Developer with a Bachelor's degree in Computer Science from ACT American College.
              Proficient in building end-to-end web applications using TypeScript, React, Python, and modern
              backend frameworks. Delivered multiple production projects across healthcare, fitness, food, and
              finance domains. Focused on clean architecture, usable interfaces, and reliable software.
            </p>
          </section>

          {/* Skills */}
          <section>
            <SectionHeading label="Technical Skills" />
            <div className="mt-2 space-y-1.5">
              <SkillRow label="Frontend"  value="TypeScript, JavaScript, React, Next.js, HTML5, CSS3, Tailwind CSS" />
              <SkillRow label="Backend"   value="Python, Django, Flask, Node.js, Express, REST APIs" />
              <SkillRow label="Databases" value="PostgreSQL, MySQL, MongoDB, SQLite" />
              <SkillRow label="Tools"     value="Git, GitHub, Linux, Docker, Vercel" />
            </div>
          </section>

          {/* Projects */}
          <section>
            <SectionHeading label="Selected Projects" />
            <div className="mt-2 space-y-4">
              {topProjects.map((p, i) => (
                <div key={i} className="pl-3 border-l-2 border-[#d0dff5]">
                  <div className="flex items-baseline justify-between gap-4 flex-wrap">
                    <span className="font-semibold text-sm text-[#1b2a4a]">{p.name}</span>
                    <span className="text-[11px] text-[#999] font-mono shrink-0">{p.url}</span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#4a7fd4] mt-0.5">{p.tech}</p>
                  <p className="text-xs text-[#555] leading-relaxed mt-0.5">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <SectionHeading label="Experience" />
            <div className="mt-2 pl-3 border-l-2 border-[#d0dff5]">
              <div className="flex items-baseline justify-between flex-wrap gap-2">
                <span className="font-semibold text-sm text-[#1b2a4a]">Full Stack Developer</span>
                <span className="text-xs text-[#888]">2023 – Present</span>
              </div>
              <p className="text-xs text-[#4a7fd4] font-semibold mb-1.5">Freelance · Addis Ababa, Ethiopia</p>
              <ul className="space-y-1">
                {[
                  "Designed and built 6+ web applications across healthcare, fitness, food, and finance sectors.",
                  "Developed Python backends and TypeScript/React frontends with REST API integration.",
                  "Managed complete project lifecycle: planning, development, deployment, and iteration.",
                ].map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#555] leading-relaxed">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[#4a7fd4] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Education */}
          <section>
            <SectionHeading label="Education" />
            <div className="mt-2 pl-3 border-l-2 border-[#d0dff5] flex items-baseline justify-between flex-wrap gap-2">
              <div>
                <p className="font-semibold text-sm text-[#1b2a4a]">Bachelor of Science in Computer Science</p>
                <p className="text-xs text-[#4a7fd4] font-semibold mt-0.5">ACT American College · Ethiopia</p>
              </div>
              <span className="text-xs text-[#888]">Graduated</span>
            </div>
          </section>

          {/* Languages */}
          <section>
            <SectionHeading label="Languages" />
            <div className="mt-2 flex gap-6 text-sm">
              <span><span className="font-semibold text-[#1b2a4a]">Amharic</span><span className="text-[#888] text-xs ml-1.5">— Native</span></span>
              <span><span className="font-semibold text-[#1b2a4a]">English</span><span className="text-[#888] text-xs ml-1.5">— Professional</span></span>
            </div>
          </section>

        </div>
      </main>

      {/* ── Footer strip ── */}
      <div className="bg-[#1b2a4a] h-2" />
    </div>
  );
}

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <h2 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1b2a4a] whitespace-nowrap">
        {label}
      </h2>
      <div className="flex-1 h-px bg-[#dde6f5]" />
    </div>
  );
}

function SkillRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3 text-xs">
      <span className="font-semibold text-[#1b2a4a] w-20 shrink-0">{label}</span>
      <span className="text-[#555]">{value}</span>
    </div>
  );
}
