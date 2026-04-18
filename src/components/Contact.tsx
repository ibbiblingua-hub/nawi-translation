import { useState } from 'react';
import { MapPin, Phone, Globe, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', language: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Address',
      value: 'Jacques Dutilhweg 276\n3065 KA Rotterdam\nThe Netherlands',
    },
    {
      icon: Phone,
      label: 'Telephone',
      value: '+31 (0)6-84083985',
      href: 'tel:+31684083985',
    },
    {
      icon: Globe,
      label: 'Website',
      value: 'www.nawi-translation.com',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#1B3557] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Get in Touch
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1B3557] mb-5">
            Request a Free Quote
          </h2>
          <p className="text-[#1B3557]/60 text-lg max-w-xl mx-auto leading-relaxed">
            Tell us about your project and we'll get back to you with a tailored quote and timeline.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div key={info.label} className="flex gap-4">
                  <div className="w-11 h-11 bg-[#C5D0E8] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-[#1B3557]" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#1B3557]/40 uppercase tracking-widest mb-1">
                      {info.label}
                    </div>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-[#1B3557] font-medium hover:text-[#1B3557]/70 transition-colors whitespace-pre-line"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-[#1B3557] font-medium whitespace-pre-line">{info.value}</div>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="border-t border-[#1B3557]/10 pt-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#F4F7FB] rounded-xl p-4">
                  <div className="text-xs text-[#1B3557]/40 uppercase tracking-widest mb-1">CoC</div>
                  <div className="text-sm font-semibold text-[#1B3557]">75488957</div>
                </div>
                <div className="bg-[#F4F7FB] rounded-xl p-4">
                  <div className="text-xs text-[#1B3557]/40 uppercase tracking-widest mb-1">VAT</div>
                  <div className="text-sm font-semibold text-[#1B3557]">NL002465262B10</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 bg-[#F4F7FB] rounded-3xl">
                <CheckCircle size={56} className="text-[#1B3557] mb-6" />
                <h3 className="text-2xl font-bold text-[#1B3557] mb-3">Thank You!</h3>
                <p className="text-[#1B3557]/60 max-w-sm leading-relaxed">
                  Your message has been received. We'll be in touch shortly with a tailored quote for your project.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', language: '', service: '', message: '' }); }}
                  className="mt-8 text-sm text-[#1B3557]/50 hover:text-[#1B3557] transition-colors underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1B3557]/50 uppercase tracking-widest mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Smith"
                      className="w-full bg-[#F4F7FB] border border-transparent rounded-xl px-4 py-3.5 text-[#1B3557] placeholder-[#1B3557]/30 text-sm focus:outline-none focus:border-[#1B3557]/30 focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1B3557]/50 uppercase tracking-widest mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full bg-[#F4F7FB] border border-transparent rounded-xl px-4 py-3.5 text-[#1B3557] placeholder-[#1B3557]/30 text-sm focus:outline-none focus:border-[#1B3557]/30 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1B3557]/50 uppercase tracking-widest mb-2">
                      Language Pair
                    </label>
                    <select
                      value={form.language}
                      onChange={(e) => setForm({ ...form, language: e.target.value })}
                      className="w-full bg-[#F4F7FB] border border-transparent rounded-xl px-4 py-3.5 text-[#1B3557] text-sm focus:outline-none focus:border-[#1B3557]/30 focus:bg-white transition-all appearance-none"
                    >
                      <option value="">Select language pair</option>
                      <option>German → Dutch</option>
                      <option>German → English</option>
                      <option>Italian → English</option>
                      <option>Italian → Dutch</option>
                      <option>Dutch → German</option>
                      <option>English → Dutch</option>
                      <option>Other combination</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1B3557]/50 uppercase tracking-widest mb-2">
                      Service Type
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-[#F4F7FB] border border-transparent rounded-xl px-4 py-3.5 text-[#1B3557] text-sm focus:outline-none focus:border-[#1B3557]/30 focus:bg-white transition-all appearance-none"
                    >
                      <option value="">Select service</option>
                      <option>Technical Documentation</option>
                      <option>Marketing Content</option>
                      <option>Software Localization</option>
                      <option>Medical Equipment</option>
                      <option>Legal Translation</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1B3557]/50 uppercase tracking-widest mb-2">
                    Project Details
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe your project — word count, deadline, subject matter, or any other relevant details..."
                    className="w-full bg-[#F4F7FB] border border-transparent rounded-xl px-4 py-3.5 text-[#1B3557] placeholder-[#1B3557]/30 text-sm focus:outline-none focus:border-[#1B3557]/30 focus:bg-white transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-[#1B3557] text-white font-semibold py-4 rounded-xl hover:bg-[#1B3557]/90 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
