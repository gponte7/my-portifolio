// Dados gerais do site. Edite aqui textos, contatos e skills.

export const site = {
  name: "Guilherme Ponte",
  role: "Desenvolvedor de software",
  intro:
    "Desenvolvedor front-end com mais de um ano de experiência em React, Next.js e TypeScript, criando interfaces responsivas e componentes reutilizáveis. Estudante de Análise e Desenvolvimento de Sistemas, mantenho projetos ativos e foco em boas práticas.",
  heroImage: "/hero.png", // arquivo dentro de /public
  resume: "/GuilhermePonte.pdf", // arquivo dentro de /public
  email: "guilhermescponte@hotmail.com",
  whatsapp: "5524992078862", // só números, com DDI e DDD
  whatsappLabel: "(24) 99207-8862",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/guilhermeponte7/" },
    { label: "GitHub", url: "https://github.com/gponte7" },
    { label: "Instagram", url: "https://www.instagram.com/gponte7/" },
  ],
};

// Para adicionar uma skill, inclua { name: "Nome" } na lista.
export type Skill = { name: string };

export const skills: Skill[] = [
  { name: "HTML" },
  { name: "CSS" },
  { name: "Tailwind CSS" },
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "React" },
  { name: "Next.js" },
  { name: "Node.js" },
];
