const nav = [
  { href: "#skills", label: "Skills" },
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-fog">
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
  );
}
