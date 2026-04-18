export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1B3557] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <img
              src="/with_padding.png"
              alt="NaWi Translation"
              className="h-14 w-auto mb-6"
            />
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Professional multilingual translation services based in Rotterdam,
              delivering precision and cultural accuracy across German, Italian, English, and Dutch.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#C5D0E8]/60 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Services', id: '#services' },
                { label: 'Languages', id: '#languages' },
                { label: 'Pricing', id: '#pricing' },
                { label: 'About', id: '#about' },
                { label: 'Contact', id: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-white/50 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#C5D0E8]/60 mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="leading-relaxed">
                Jacques Dutilhweg 276<br />
                3065 KA Rotterdam<br />
                The Netherlands
              </li>
              <li>
                <a href="tel:+31684083985" className="hover:text-white transition-colors">
                  +31 (0)6-84083985
                </a>
              </li>
              <li className="text-white/30">www.nawi-translation.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} NaWi Translation. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/30">
            <span>CoC: 75488957</span>
            <span className="w-px h-3 bg-white/20" />
            <span>VAT: NL002465262B10</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
