import { Wrench, Megaphone, Monitor, Stethoscope, Scale, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Technical Documentation',
    description:
      'Precise translation of technical manuals, user guides, engineering documents, and product specifications. We ensure accuracy in every technical detail.',
    tags: ['Manuals', 'Engineering', 'Specifications'],
  },
  {
    icon: Megaphone,
    title: 'Marketing Content',
    description:
      'Culturally adapted marketing materials that resonate with your target audience. From campaigns to branding — we make your message travel.',
    tags: ['Campaigns', 'Branding', 'Copywriting'],
  },
  {
    icon: Monitor,
    title: 'Software Localization',
    description:
      'End-to-end localization of applications and software products. UI strings, help files, and release notes adapted for each target market.',
    tags: ['UI/UX', 'Apps', 'SaaS'],
  },
  {
    icon: Stethoscope,
    title: 'Medical Equipment',
    description:
      'Regulatory-compliant translation of medical device documentation, IFUs, and clinical content. Precision where it matters most.',
    tags: ['IFU', 'Regulatory', 'Clinical'],
  },
  {
    icon: Scale,
    title: 'Legal Translations',
    description:
      'Accurate translation of contracts, agreements, court documents, and legal correspondence with strict adherence to legal terminology.',
    tags: ['Contracts', 'Court Docs', 'Compliance'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#1B3557] text-sm font-semibold tracking-widest uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1B3557] mb-5">
            Our Areas of Expertise
          </h2>
          <p className="text-[#1B3557]/60 text-lg max-w-2xl mx-auto leading-relaxed">
            We combine deep subject-matter knowledge with linguistic precision to deliver
            translations that are accurate, fluent, and contextually appropriate.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative bg-[#F4F7FB] rounded-2xl p-8 hover:bg-[#1B3557] transition-all duration-300 cursor-default ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="w-12 h-12 bg-[#C5D0E8] group-hover:bg-[#C5D0E8]/20 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon size={22} className="text-[#1B3557] group-hover:text-[#C5D0E8] transition-colors duration-300" />
                </div>

                <h3 className="text-lg font-bold text-[#1B3557] group-hover:text-white mb-3 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#1B3557]/60 group-hover:text-white/70 text-sm leading-relaxed mb-6 transition-colors duration-300">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-white group-hover:bg-[#C5D0E8]/15 text-[#1B3557] group-hover:text-[#C5D0E8] border border-[#1B3557]/10 group-hover:border-[#C5D0E8]/30 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight size={18} className="text-[#C5D0E8]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
