import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface NavbarProps {
  onOpenReserve: () => void;
  tableOrderCount: number;
  onOpenOrderSummary: () => void;
  onNavigate: (selector: string) => void;
}

export function Navbar({
  onOpenReserve,
  tableOrderCount,
  onOpenOrderSummary,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/92 backdrop-blur-md border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#menu"
          onClick={(e) => handleNavClick(e, '#menu')}
          className="font-display text-3xl font-black tracking-tight uppercase text-[#161412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
        >
          VOLTA
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-[0.14em] uppercase text-[#161412]/80"
        >
          <a
            href="#menu"
            onClick={(e) => handleNavClick(e, '#menu')}
            className="hover:text-[#161412] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            MENU
          </a>
          <a
            href="#tartufo"
            onClick={(e) => handleNavClick(e, '#tartufo')}
            className="hover:text-[#161412] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            TARTUFO
          </a>
          <a
            href="#la-tavola"
            onClick={(e) => handleNavClick(e, '#la-tavola')}
            className="hover:text-[#161412] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            LA TAVOLA
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, '#about')}
            className="hover:text-[#161412] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            ABOUT
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={
              tableOrderCount > 0 ? onOpenOrderSummary : onOpenReserve
            }
            className="px-5 py-2.5 rounded-full bg-[#161412] text-[#FAF7F2] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-neutral-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            {tableOrderCount > 0
              ? `BOOK A TABLE · ${tableOrderCount}`
              : 'BOOK A TABLE'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-black/15 text-[#161412] hover:bg-black/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-black/10 bg-[#FAF7F2] px-4 py-4 flex flex-col gap-1"
        >
          {[
            {href: '#menu', label: 'MENU'},
            {href: '#tartufo', label: 'TARTUFO'},
            {href: '#la-tavola', label: 'LA TAVOLA'},
            {href: '#about', label: 'ABOUT'},
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="py-3 px-2 text-sm font-semibold tracking-[0.12em] uppercase text-[#161412] hover:bg-black/5 rounded-lg"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
