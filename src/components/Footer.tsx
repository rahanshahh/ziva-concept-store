export default function Footer() {
  return (
    <footer className="w-full bg-[var(--espresso)] text-[var(--ivory)] font-[family-name:var(--font-sans)] px-[4%] pt-20 pb-10 mt-auto border-t border-[rgba(201,169,110,0.25)]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
        {/* Brand Column */}
        <div className="flex flex-col items-start text-left">
          <h3 className="font-[family-name:var(--font-serif)] italic text-2xl font-light leading-none -tracking-normal mb-1">
            ZIVA
          </h3>
          <p className="text-[0.55rem] uppercase tracking-[0.3em] text-[var(--gold)] leading-none mb-6">
            A Concept Store
          </p>
          <p className="text-[0.85rem] opacity-60 leading-relaxed max-w-[280px]">
            A curation of textures, silhouettes, and intention. For the modern Indian woman.
          </p>
        </div>

        {/* Shop Column */}
        <div className="flex flex-col gap-2">
          <h4 className="text-[0.7rem] uppercase tracking-[0.1em] text-[var(--gold)] mb-3 opacity-100 font-normal">Shop</h4>
          <a href="/new-arrivals" className="text-[0.75rem] text-[var(--blush)] hover:text-[var(--gold)] transition-colors duration-300">New Arrivals</a>
          <a href="/collections" className="text-[0.75rem] text-[var(--blush)] hover:text-[var(--gold)] transition-colors duration-300">Collections</a>
          <a href="/accessories" className="text-[0.75rem] text-[var(--blush)] hover:text-[var(--gold)] transition-colors duration-300">Accessories</a>
        </div>

        {/* Info Column */}
        <div className="flex flex-col gap-2">
          <h4 className="text-[0.7rem] uppercase tracking-[0.1em] text-[var(--gold)] mb-3 opacity-100 font-normal">Information</h4>
          <a href="/about" className="text-[0.75rem] text-[var(--blush)] hover:text-[var(--gold)] transition-colors duration-300">About Us</a>
          <a href="/faq" className="text-[0.75rem] text-[var(--blush)] hover:text-[var(--gold)] transition-colors duration-300">FAQ & Returns</a>
          <a href="/size-guide" className="text-[0.75rem] text-[var(--blush)] hover:text-[var(--gold)] transition-colors duration-300">Size Guide</a>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col gap-2">
          <h4 className="text-[0.7rem] uppercase tracking-[0.1em] text-[var(--gold)] mb-3 opacity-100 font-normal">Contact</h4>
          <p className="text-[0.75rem] text-[var(--blush)] leading-relaxed">Mumbai, India</p>
          <a href="mailto:hello@zivaconcept.com" className="text-[0.75rem] text-[var(--blush)] hover:text-[var(--gold)] transition-colors duration-300">hello@zivaconcept.com</a>
          <div className="flex gap-4 mt-2">
            <a href="#" className="opacity-70 hover:opacity-100 hover:text-[var(--gold)] transition-colors">
              <span className="sr-only">Instagram</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full pt-6 border-t border-[rgba(201,169,110,0.15)] flex flex-col md:flex-row justify-between items-center opacity-45">
        <p className="text-[0.65rem] mb-2 md:mb-0">© 2025 Ziva — A Concept Store</p>
        <p className="text-[0.65rem] italic font-serif">Designed with intention.</p>
      </div>
    </footer>
  );
}
