import { ShieldCheck, Clock, FileCheck, Headphones } from 'lucide-react';

const items = [
  { icon: ShieldCheck, label: 'Certified Translations' },
  { icon: Clock, label: 'Fast Turnaround' },
  { icon: FileCheck, label: 'Revision Included' },
  { icon: Headphones, label: 'Dedicated Support' },
];

export default function TrustBar() {
  return (
    <div className="bg-[#C5D0E8]/30 border-y border-[#1B3557]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3">
                <Icon size={18} className="text-[#1B3557]/60 flex-shrink-0" />
                <span className="text-sm font-medium text-[#1B3557]/70">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
