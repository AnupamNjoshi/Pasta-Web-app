interface FooterProps {
  onOpenReserve: () => void;
  onNavigate: (selector: string) => void;
}

export function Footer({onOpenReserve, onNavigate}: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-[#161412] text-[#FAF7F2] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <div>
          <span className="font-display font-black uppercase text-4xl tracking-tight block">
            VOLTA
          </span>
          <p className="text-xs text-neutral-400 mt-1">
            Modern Italian Pasta · 69, Laxmi Enclave, Dakoli, Zirakpur
          </p>
          <p className="text-xs text-neutral-400 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="tel:+918847374914"
              className="font-mono-tabular hover:text-white transition-colors"
            >
              +91-8847374914
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:joshianupam32@gmail.com"
              className="hover:text-white transition-colors"
            >
              joshianupam32@gmail.com
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-300"
        >
          <a
            href="#menu"
            onClick={(e) => handleLink(e, '#menu')}
            className="hover:text-white transition-colors"
          >
            MENU
          </a>
          <a
            href="#tartufo"
            onClick={(e) => handleLink(e, '#tartufo')}
            className="hover:text-white transition-colors"
          >
            TARTUFO
          </a>
          <a
            href="#la-tavola"
            onClick={(e) => handleLink(e, '#la-tavola')}
            className="hover:text-white transition-colors"
          >
            LA TAVOLA
          </a>
          <a
            href="#about"
            onClick={(e) => handleLink(e, '#about')}
            className="hover:text-white transition-colors"
          >
            ABOUT
          </a>
          <button
            type="button"
            onClick={onOpenReserve}
            className="text-white underline underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer"
          >
            BOOK A TABLE
          </button>
        </nav>

        <p className="text-xs text-neutral-500 font-mono-tabular">
          © {new Date().getFullYear()} VOLTA PASTA
        </p>
      </div>
    </footer>
  );
}
