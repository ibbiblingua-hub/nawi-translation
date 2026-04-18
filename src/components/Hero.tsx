import { ArrowRight, Globe } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-[#1B3557] flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#C5D0E8]/10 blur-3xl translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#C5D0E8]/8 blur-3xl -translate-x-1/3 translate-y-1/4" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(197,208,232,1) 39px, rgba(197,208,232,1) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(197,208,232,1) 39px, rgba(197,208,232,1) 40px)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C5D0E8]/15 border border-[#C5D0E8]/30 rounded-full px-4 py-2 mb-8">
              <Globe size={14} className="text-[#C5D0E8]" />
              <span className="text-[#C5D0E8] text-xs font-medium tracking-wider uppercase">
                Based in Rotterdam, Netherlands
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
              Words That{' '}
              <span className="text-[#C5D0E8]">Travel</span>{' '}
              Your Ambition
            </h1>

            <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-xl">
              Professional multilingual translation services in German, Italian, English, and Dutch.
              Delivering precision, cultural accuracy, and competitive rates from{' '}
              <span className="text-[#C5D0E8] font-semibold">€0.03 per word</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo('#contact')}
                className="group inline-flex items-center gap-2 bg-[#C5D0E8] text-[#1B3557] font-semibold px-8 py-4 rounded-full hover:bg-white transition-all duration-200"
              >
                Request a Free Quote
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo('#services')}
                className="inline-flex items-center gap-2 border border-white/30 text-white font-medium px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-200"
              >
                Our Services
              </button>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-8">
              {[
                { value: '2019', label: 'Founded' },
                { value: '4+', label: 'Languages' },
                { value: '€0.03', label: 'Per Word From' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-white/50 tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="w-[420px] h-[420px] rounded-3xl bg-[#C5D0E8]/10 border border-[#C5D0E8]/20 backdrop-blur-sm flex items-center justify-center p-12">
                <img
                  src="/with_padding.png"
                  alt="NaWi Translation"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-[#C5D0E8] flex flex-col items-center justify-center shadow-xl">
                <span className="text-2xl font-bold text-[#1B3557]">5+</span>
                <span className="text-xs text-[#1B3557]/70 text-center font-medium mt-1 leading-tight">Fields of<br/>Expertise</span>
              </div>
              <div className="absolute -top-6 -left-6 w-28 h-28 rounded-2xl bg-[#1B3557] border border-[#C5D0E8]/30 flex flex-col items-center justify-center shadow-xl">
                <span className="text-2xl font-bold text-[#C5D0E8]">NL</span>
                <span className="text-xs text-white/60 font-medium mt-1">Rotterdam</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
