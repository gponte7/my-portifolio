import Image from "next/image";
import { site, skills, type Skill } from "@/data/site";
import { projects } from "@/data/projects";

const nav = [
  { href: "#skills", label: "Skills" },
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

const linkClass =
  "inline-flex items-center border-2 border-ink px-5 py-2.5 text-sm font-semibold transition-colors";

const services = [
  {
    number: "01",
    title: "Sites e aplicações web",
    description:
      "Desenvolvimento de experiências web sob medida, da estrutura à interface final.",
  },
  {
    number: "02",
    title: "Interfaces responsivas",
    description:
      "Layouts pensados para funcionar bem em celulares, tablets e desktops.",
  },
  {
    number: "03",
    title: "Experiências interativas",
    description:
      "Interfaces com React, Next.js e TypeScript, usando componentes claros e reutilizáveis.",
  },
  {
    number: "04",
    title: "Melhorias e manutenção",
    description:
      "Ajustes, novas funcionalidades e evolução de aplicações já existentes.",
  },
];

const skillMarks: Record<string, string> = {
  "Tailwind CSS": "TW",
  JavaScript: "JS",
  TypeScript: "TS",
  "Node.js": "NO",
};

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <li className="group flex items-center gap-4 rounded-xl border border-ink/10 bg-white/80 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-cobalt/40 hover:shadow-md">
      <span
        aria-hidden="true"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-fog font-display text-sm font-extrabold tracking-tight text-cobalt"
      >
        {skillMarks[skill.name] ?? skill.name.charAt(0).toUpperCase()}
      </span>
      <span className="font-semibold">{skill.name}</span>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b-2 border-ink bg-fog/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#inicio" className="font-display text-xl font-extrabold">
            GPonte
          </a>
          <ul className="flex gap-3 text-xs font-semibold sm:gap-8 sm:text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="underline-offset-4 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {/* Início */}
        <section id="inicio" className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:pt-20">
          <div className="grid items-end gap-14 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="mb-5 text-lg font-semibold text-cobalt">{site.role}</p>
              <h1 className="font-display text-[clamp(3.25rem,11vw,8.5rem)] font-extrabold leading-[0.88] tracking-tight">
                Guilherme
                <br />
                Ponte
              </h1>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-mute">{site.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={site.resume}
                  className={`${linkClass} bg-ink text-fog hover:bg-cobalt hover:border-cobalt`}
                >
                  Baixar currículo
                </a>
                <a href="#projetos" className={`${linkClass} hover:bg-butter`}>
                  Ver projetos
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[320px]">
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-cobalt" />
              <div className="relative aspect-[4/5] overflow-hidden border-2 border-ink bg-white">
                <Image
                  src={site.heroImage}
                  alt="Ilustração de um desenvolvedor trabalhando em um computador"
                  fill
                  priority
                  sizes="320px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Skills</h2>
            </div>
            <p className="max-w-md leading-relaxed text-mute">
              Tecnologias que uso para criar interfaces e aplicações web.
            </p>
          </div>
          <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {skills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </ul>
        </section>

        {/* Serviços */}
        <section id="servicos" className="bg-ink text-fog">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-butter">
                  Como posso ajudar
                </p>
                <h2 className="font-display text-4xl font-extrabold sm:text-5xl">
                  O que posso fazer
                </h2>
              </div>
              <p className="max-w-md leading-relaxed text-fog/70">
                Da primeira ideia aos próximos passos de um projeto web.
              </p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <li
                  key={service.number}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-cobalt/60 hover:bg-white/[0.07]"
                >
                  <p className="font-display text-sm font-bold tracking-widest text-butter">
                    {service.number}
                  </p>
                  <h3 className="mt-8 font-display text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fog/70">
                    {service.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Projetos</h2>

          <ul className="mt-14 space-y-20">
            {projects.map((project, index) => (
              <li
                key={project.title}
                className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/10] overflow-hidden border-2 border-ink bg-butter">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`Captura de tela de ${project.title}`}
                        fill
                        sizes="(min-width: 1024px) 700px, 100vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center font-display text-8xl font-extrabold">
                        {project.title.charAt(0)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="font-display text-3xl font-extrabold sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-mute">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${linkClass} bg-ink text-fog hover:bg-cobalt hover:border-cobalt`}
                      >
                        Ver projeto
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${linkClass} hover:bg-butter`}
                      >
                        Ver código
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Contato */}
        <section id="contato" className="bg-cobalt text-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">
              Vamos conversar?
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="mt-8 block w-fit max-w-full whitespace-nowrap font-display text-[clamp(1rem,4.8vw,2.25rem)] font-bold underline decoration-butter decoration-4 underline-offset-8"
            >
              {site.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg font-semibold">
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                WhatsApp {site.whatsappLabel}
              </a>
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 py-6 text-center text-sm text-fog">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}
