const languages = [
  {
    code: 'DE',
    name: 'German',
    flag: '🇩🇪',
    description: 'From technical documentation to business correspondence, we deliver fluent and precise German translations.',
    pairs: ['DE → EN', 'DE → NL', 'DE → IT'],
  },
  {
    code: 'IT',
    name: 'Italian',
    flag: '🇮🇹',
    description: 'Culturally nuanced Italian translations for marketing, legal, and technical content that resonates with Italian audiences.',
    pairs: ['IT → EN', 'IT → NL', 'IT → DE'],
  },
  {
    code: 'EN',
    name: 'English',
    flag: '🇬🇧',
    description: 'Global-standard English translations with mastery of both British and American variants for international reach.',
    pairs: ['EN → DE', 'EN → NL', 'EN → IT'],
  },
  {
    code: 'NL',
    name: 'Dutch',
    flag: '🇳🇱',
    description: 'Native-level Dutch translations crafted in Rotterdam — the language of our home, handled with care and expertise.',
    pairs: ['NL → EN', 'NL → DE', 'NL → IT'],
  },
];

export default function Languages() {
  return (
    <section id="languages" className="py-24 bg-[#F4F7FB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#1B3557] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Language Pairs
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1B3557] mb-5">
            Languages We Work In
          </h2>
          <p className="text-[#1B3557]/60 text-lg max-w-2xl mx-auto leading-relaxed">
            We translate across four European languages, covering all major combinations
            with cultural fluency and terminological precision.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className="bg-white rounded-2xl p-8 border border-[#1B3557]/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="text-5xl mb-5">{lang.flag}</div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-2xl font-bold text-[#1B3557]">{lang.name}</span>
                <span className="text-sm font-mono text-[#1B3557]/40">{lang.code}</span>
              </div>
              <p className="text-sm text-[#1B3557]/60 leading-relaxed mb-6">
                {lang.description}
              </p>
              <div className="space-y-2">
                {lang.pairs.map((pair) => (
                  <div
                    key={pair}
                    className="flex items-center gap-2 bg-[#C5D0E8]/20 rounded-lg px-3 py-1.5"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1B3557]/40" />
                    <span className="text-xs font-mono font-semibold text-[#1B3557]/70 tracking-wider">
                      {pair}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
