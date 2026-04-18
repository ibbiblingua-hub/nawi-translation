import { MapPin, Calendar, Award, Users } from 'lucide-react';

const values = [
  {
    icon: Award,
    title: 'Quality First',
    description: 'Every translation is reviewed for accuracy, fluency, and cultural appropriateness before delivery.',
  },
  {
    icon: Users,
    title: 'Client-Centered',
    description: 'We work closely with every client to understand their needs and deliver results that exceed expectations.',
  },
  {
    icon: MapPin,
    title: 'Locally Rooted',
    description: 'Based in Rotterdam, we bring a Dutch work ethic of reliability, directness, and precision to every project.',
  },
  {
    icon: Calendar,
    title: 'Since 2019',
    description: 'Years of experience delivering professional translations across industries and language combinations.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F4F7FB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="bg-[#1B3557] rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, rgba(197,208,232,1) 0, rgba(197,208,232,1) 1px, transparent 0, transparent 50%)',
                  backgroundSize: '20px 20px',
                }}
              />
              <div className="relative flex items-center justify-center py-8">
                <img
                  src="/with_padding.png"
                  alt="NaWi Translation"
                  className="w-full max-w-xs h-auto"
                />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 border border-[#1B3557]/5">
                <div className="text-3xl font-bold text-[#1B3557] mb-1">Rotterdam</div>
                <div className="text-sm text-[#1B3557]/50">Headquarters</div>
              </div>
              <div className="bg-[#1B3557] rounded-2xl p-6">
                <div className="text-3xl font-bold text-[#C5D0E8] mb-1">CoC</div>
                <div className="text-sm text-white/50">75488957</div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-[#1B3557] text-sm font-semibold tracking-widest uppercase mb-4 block">
              About Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1B3557] mb-6">
              Your Trusted Partner in Professional Translation
            </h2>
            <p className="text-[#1B3557]/60 text-lg leading-relaxed mb-6">
              Founded in 2019 in Rotterdam, NaWi Translation was built on the belief that
              professional translation should be both accessible and exceptional. We are a
              dedicated translation company serving clients across industries and borders.
            </p>
            <p className="text-[#1B3557]/60 leading-relaxed mb-10">
              From a single page to large-scale documentation projects, every translation
              we deliver reflects our commitment to quality, precision, and cultural
              authenticity. We combine expert knowledge with competitive rates to provide
              real value to businesses and individuals alike.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {values.map((val) => {
                const Icon = val.icon;
                return (
                  <div key={val.title} className="flex gap-4">
                    <div className="w-10 h-10 bg-[#C5D0E8] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[#1B3557]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#1B3557] mb-1">{val.title}</div>
                      <div className="text-sm text-[#1B3557]/55 leading-relaxed">{val.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
