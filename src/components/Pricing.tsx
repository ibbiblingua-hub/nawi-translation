import { Check, ArrowRight } from 'lucide-react';

const features = [
  'All language pairs covered',
  'Subject-matter specialists',
  'Cultural adaptation included',
  'Fast turnaround times',
  'Confidentiality guaranteed',
  'Revision included',
];

export default function Pricing() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#1B3557] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Transparent Pricing
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1B3557] mb-6">
              Competitive Rates, Professional Quality
            </h2>
            <p className="text-[#1B3557]/60 text-lg leading-relaxed mb-8">
              We believe professional translation should be accessible. Our rates start from
              one of the most competitive prices in the market, without compromising on quality.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {features.map((feat) => (
                <div key={feat} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C5D0E8] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={11} className="text-[#1B3557]" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-[#1B3557]/70 leading-snug">{feat}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollTo('#contact')}
              className="group inline-flex items-center gap-2 bg-[#1B3557] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#1B3557]/90 transition-all duration-200"
            >
              Request a Custom Quote
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="relative">
            <div className="bg-[#1B3557] rounded-3xl p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5D0E8]/10 rounded-full translate-x-1/3 -translate-y-1/3 blur-2xl" />

              <div className="relative">
                <div className="mb-8">
                  <p className="text-[#C5D0E8]/70 text-sm font-medium mb-2 tracking-wide uppercase">Starting from</p>
                  <div className="flex items-end gap-1">
                    <span className="text-6xl font-bold text-white">€0.03</span>
                    <span className="text-[#C5D0E8]/60 text-lg mb-2">/word</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  {[
                    { label: 'Standard Translation', rate: 'from €0.03/word' },
                    { label: 'Specialized Technical', rate: 'from €0.05/word' },
                    { label: 'Legal & Medical', rate: 'from €0.07/word' },
                    { label: 'Software Localization', rate: 'on request' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between border-b border-[#C5D0E8]/15 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-white/80 text-sm">{item.label}</span>
                      <span className="text-[#C5D0E8] text-sm font-semibold">{item.rate}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-[#C5D0E8]/10 border border-[#C5D0E8]/20 rounded-xl p-4">
                  <p className="text-[#C5D0E8]/80 text-xs leading-relaxed">
                    Final pricing depends on language pair, subject matter, volume, and deadline.
                    Contact us for a precise quote tailored to your project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
