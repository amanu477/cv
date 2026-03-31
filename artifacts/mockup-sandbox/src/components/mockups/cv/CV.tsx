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
    <div className="min-h-screen bg-[#f8f8f6] font-['Inter'] text-[#1a1a1a] py-14 px-8">
      <div className="max-w-[720px] mx-auto">

        {/* Header */}
        <header className="mb-8 pb-6 border-b-2 border-[#1a1a1a]">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-4xl font-black tracking-tight text-[#1a1a1a] mb-1">
                Amanuel Bekuma
              </h1>
              <p className="text-base font-semibold text-[#4a4a8a] mb-4 tracking-wide">
                Full Stack Developer
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-[#555]">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#4a4a8a]" />
                  amanubekuma499@gmail.com
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#4a4a8a]" />
                  Addis Ababa, Ethiopia
                </span>
                <span className="flex items-center gap-1.5">
                  <Github className="w-3.5 h-3.5 text-[#4a4a8a]" />
                  github.com/amanu477
                </span>
              </div>
            </div>
            <img
              src="/__mockup/images/profile.jpg"
              alt="Amanuel Bekuma"
              className="w-24 h-24 rounded-sm object-cover object-top border border-[#ddd] shrink-0"
            />
          </div>
        </header>

        {/* Profile */}
        <section className="mb-7">
          <SectionHeading label="Profile" />
          <p className="text-sm text-[#444] leading-relaxed mt-2">
            Full Stack Developer with a Bachelor's degree in Computer Science from ACT American College.
            Proficient in building end-to-end web applications using TypeScript, React, Python, and modern
            backend frameworks. Delivered multiple production projects across healthcare, fitness, food, and
            finance domains. Focused on clean architecture, usable interfaces, and reliable software.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-7">
          <SectionHeading label="Technical Skills" />
          <div className="mt-2 space-y-1.5 text-sm">
            <SkillRow label="Frontend" value="TypeScript, JavaScript, React, Next.js, HTML5, CSS3, Tailwind CSS" />
            <SkillRow label="Backend" value="Python, Django, Flask, Node.js, Express, REST APIs" />
            <SkillRow label="Databases" value="PostgreSQL, MySQL, MongoDB, SQLite" />
            <SkillRow label="Tools" value="Git, GitHub, Linux, Docker, Vercel" />
          </div>
        </section>

        {/* Projects */}
        <section className="mb-7">
          <SectionHeading label="Selected Projects" />
          <div className="mt-2 space-y-4">
            {topProjects.map((p, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between gap-4 flex-wrap">
                  <span className="font-semibold text-sm text-[#1a1a1a]">{p.name}</span>
                  <span className="text-[11px] text-[#888] font-mono shrink-0">{p.url}</span>
                </div>
                <p className="text-[11px] font-medium text-[#4a4a8a] mt-0.5">{p.tech}</p>
                <p className="text-xs text-[#555] leading-relaxed mt-0.5">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mb-7">
          <SectionHeading label="Experience" />
          <div className="mt-2">
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <span className="font-semibold text-sm text-[#1a1a1a]">Full Stack Developer</span>
              <span className="text-xs text-[#888]">2023 – Present</span>
            </div>
            <p className="text-xs text-[#4a4a8a] font-medium mb-1.5">Freelance · Addis Ababa, Ethiopia</p>
            <ul className="space-y-1">
              {[
                "Designed and built 6+ web applications across healthcare, fitness, food, and finance sectors.",
                "Developed Python backends and TypeScript/React frontends with REST API integration.",
                "Managed complete project lifecycle: planning, development, deployment, and iteration.",
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#555] leading-relaxed">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[#4a4a8a] shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Education */}
        <section className="mb-7">
          <SectionHeading label="Education" />
          <div className="mt-2 flex items-baseline justify-between flex-wrap gap-2">
            <div>
              <p className="font-semibold text-sm text-[#1a1a1a]">Bachelor of Science in Computer Science</p>
              <p className="text-xs text-[#4a4a8a] font-medium mt-0.5">ACT American College · Ethiopia</p>
            </div>
            <span className="text-xs text-[#888]">Graduated</span>
          </div>
        </section>

        {/* Languages */}
        <section>
          <SectionHeading label="Languages" />
          <div className="mt-2 flex gap-8 text-sm">
            <span><span className="font-semibold text-[#1a1a1a]">Amharic</span> <span className="text-[#888] text-xs">— Native</span></span>
            <span><span className="font-semibold text-[#1a1a1a]">English</span> <span className="text-[#888] text-xs">— Professional</span></span>
          </div>
        </section>

      </div>
    </div>
  );
}

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <h2 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#4a4a8a]">{label}</h2>
      <div className="flex-1 h-px bg-[#d0d0d0]" />
    </div>
  );
}

function SkillRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 text-xs">
      <span className="font-semibold text-[#1a1a1a] w-20 shrink-0">{label}</span>
      <span className="text-[#555]">{value}</span>
    </div>
  );
}
