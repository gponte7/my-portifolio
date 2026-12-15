// ─────────────────────────────────────────────────────────────
// COMO ADICIONAR UM PROJETO
// 1. (Opcional) Coloque a imagem em /public, por exemplo /public/meu-app.png
// 2. Copie um bloco abaixo, cole no topo da lista e preencha os campos.
// 3. Salve. O site monta o card sozinho.
//
// Campos opcionais: image, demo, repo. Sem image, o card mostra a inicial do título.
// Projetos aparecem na ordem da lista: o primeiro fica no topo.
// ─────────────────────────────────────────────────────────────

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string; // caminho dentro de /public
  demo?: string; // link do projeto no ar
  repo?: string; // link do código no GitHub
};

export const projects: Project[] = [
  {
    title: "Fluxo",
    description:
      "Aplicação de finanças pessoais para registrar receitas e despesas, acompanhar saldos e visualizar gráficos. Inclui planejamento financeiro e pode ser instalada como PWA.",
    tags: ["Next.js", "TypeScript", "Supabase", "PWA"],
    image: "/fluxo-next.png",
    demo: "https://fluxo-next-omega.vercel.app",
    repo: "https://github.com/gponte7/fluxo-next",
  },
  {
    title: "Spotify Search",
    description:
      "Busque os álbuns dos seus artistas favoritos e abra cada um direto no Spotify.",
    tags: ["React", "TypeScript", "API do Spotify"],
    image: "/spotify.png",
    demo: "https://spotify-app-pied.vercel.app/",
  },
  {
    title: "Coffee Delivery",
    description:
      "E-commerce para pedir seus cafés favoritos de onde você estiver.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    image: "/coffee-delivery.png",
    repo: "https://github.com/gponte7/coffee-delivery",
  },
  {
    title: "Github Blog",
    description:
      "Reúne as issues dos repositórios da sua conta do GitHub como posts de um blog.",
    tags: ["React", "TypeScript", "API do GitHub"],
    image: "/github-blog.gif",
    repo: "https://github.com/gponte7/github-blog",
  },
];
