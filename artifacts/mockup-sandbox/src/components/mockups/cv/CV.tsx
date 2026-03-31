import { Mail, MapPin, Github, ExternalLink, Code2, Database, Globe, Layers } from "lucide-react";

const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "Redux"],
  backend: ["Node.js", "Express", "Python", "Django", "REST APIs", "GraphQL"],
  database: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Drizzle ORM"],
  devops: ["Git", "GitHub", "Docker", "Linux", "CI/CD", "Vercel", "AWS"],
};

const projects = [
  {
    name: "Project — Add your GitHub username to load real repos",
    description: "Your repositories will be shown here once you provide your GitHub username.",
    tech: ["React", "Node.js", "PostgreSQL"],
    url: "#",
  },
];

const experience = [
  {
    role: "Full Stack Developer",
    company: "Freelance / Self-Employed",
    period: "2022 — Present",
    location: "Addis Ababa, Ethiopia",
    bullets: [
      "Built and deployed full-stack web applications for clients using React, Node.js, and PostgreSQL.",
      "Designed RESTful APIs and integrated third-party services.",
      "Collaborated with cross-functional teams to deliver scalable solutions.",
    ],
  },
];

export function CV() {
  return (
    <div className="min-h-screen bg-[#0f0f13] text-white font-['Inter'] py-12 px-6">
      <div className="max-w-[780px] mx-auto">

        {/* Header */}
        <header className="mb-10 border-b border-white/10 pb-10">
          <div className="flex items-start justify-between flex-wrap gap-6">
            <div>
              <h1 className="text-5xl font-black tracking-tight text-white leading-none mb-2">
                Amanuel<br />
                <span className="text-[#6c63ff]">Bekuma</span>
              </h1>
              <p className="text-lg text-white/60 font-medium mt-3">Full Stack Developer</p>
            </div>
            <div className="flex flex-col gap-2 text-sm text-white/50 mt-2">
              <a href="mailto:amanubekuma499@gmail.com" className="flex items-center gap-2 hover:text-[#6c63ff] transition-colors">
                <Mail className="w-4 h-4" />
                amanubekuma499@gmail.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Addis Ababa, Ethiopia
              </span>
              <span className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                github.com/your-username
              </span>
            </div>
          </div>

          {/* Summary */}
          <p className="mt-8 text-white/70 text-base leading-relaxed max-w-2xl">
            Passionate Full Stack Developer with a Bachelor's degree in Computer Science, 
            building scalable web applications end-to-end. Experienced with modern JavaScript 
            frameworks, backend APIs, and cloud deployment — focused on delivering clean, 
            performant products.
          </p>
        </header>

        {/* Skills */}
        <section className="mb-10">
          <SectionTitle icon={<Code2 className="w-4 h-4" />} label="Skills" />
          <div className="grid grid-cols-2 gap-4 mt-5">
            <SkillGroup label="Frontend" items={skills.frontend} color="#6c63ff" />
            <SkillGroup label="Backend" items={skills.backend} color="#22d3ee" />
            <SkillGroup label="Databases" items={skills.database} color="#f59e0b" />
            <SkillGroup label="DevOps & Tools" items={skills.devops} color="#4ade80" />
          </div>
        </section>

        {/* Experience */}
        <section className="mb-10">
          <SectionTitle icon={<Layers className="w-4 h-4" />} label="Experience" />
          <div className="mt-5 space-y-6">
            {experience.map((job, i) => (
              <div key={i} className="border border-white/10 rounded-xl p-5 bg-white/[0.03]">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-white text-base">{job.role}</h3>
                    <p className="text-[#6c63ff] text-sm font-medium">{job.company}</p>
                  </div>
                  <div className="text-right text-xs text-white/40">
                    <p>{job.period}</p>
                    <p>{job.location}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-white/60 text-sm leading-relaxed">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#6c63ff] shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-10">
          <SectionTitle icon={<Globe className="w-4 h-4" />} label="Projects" />
          <div className="mt-5 grid gap-4">
            {projects.map((p, i) => (
              <div key={i} className="border border-white/10 rounded-xl p-5 bg-white/[0.03] group hover:border-[#6c63ff]/40 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-white text-sm">{p.name}</h3>
                  {p.url !== "#" && (
                    <a href={p.url} className="text-white/30 hover:text-[#6c63ff] transition-colors shrink-0">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#6c63ff]/10 text-[#6c63ff] border border-[#6c63ff]/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-10">
          <SectionTitle icon={<Database className="w-4 h-4" />} label="Education" />
          <div className="mt-5 border border-white/10 rounded-xl p-5 bg-white/[0.03]">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-bold text-white text-base">Bachelor of Science — Computer Science</h3>
                <p className="text-[#6c63ff] text-sm font-medium mt-0.5">Ethiopia</p>
              </div>
              <span className="text-xs text-white/40">Graduated</span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-white/20 text-xs pt-4 border-t border-white/10">
          amanubekuma499@gmail.com · Addis Ababa, Ethiopia
        </footer>
      </div>
    </div>
  );
}

function SectionTitle({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[#6c63ff]">{icon}</span>
      <h2 className="text-xs font-bold uppercase tracking-widest text-white/40">{label}</h2>
      <div className="flex-1 h-px bg-white/10 ml-2" />
    </div>
  );
}

function SkillGroup({ label, items, color }: { label: string; items: string[]; color: string }) {
  return (
    <div className="border border-white/10 rounded-xl p-4 bg-white/[0.02]">
      <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color }}>{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((s) => (
          <span key={s} className="text-xs px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
