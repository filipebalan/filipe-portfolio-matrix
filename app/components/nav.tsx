export function Navbar() {
  const navItems = {
    '#home': { name: 'Início' },
    '#sobre': { name: 'Sobre Mim' },
    '#skills': { name: 'Skills' },
    '#projetos': { name: 'Projetos' },
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-sm border-b border-[#00FF41]/20 py-4">
      <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <span className="font-bold text-xl text-glow text-[#00FF41]">FB</span>
        <div className="flex gap-6">
          {Object.entries(navItems).map(([path, { name }]) => (
            <a
              key={path}
              href={path}
              className="text-zinc-400 hover:text-[#00FF41] transition-all duration-300 text-sm font-mono tracking-wide"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}