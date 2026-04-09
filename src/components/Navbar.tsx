import { useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Connect", href: "#connect" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent border-b border-primary/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="#" className="font-display font-bold text-xl text-primary text-glow tracking-wider">
          BLOOD MINER
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-foreground text-glow hover:text-primary font-display text-sm uppercase tracking-wider transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="https://www.youtube.com/@Bloodminer-org"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-4 py-1.5 rounded font-display text-xs uppercase tracking-wider box-glow hover:brightness-125 transition-all"
          >
            Subscribe
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground p-2" aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="bg-background/40 backdrop-blur-sm border-b border-primary/10 px-4 pb-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-foreground text-glow hover:text-primary font-display uppercase tracking-wider text-sm">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
