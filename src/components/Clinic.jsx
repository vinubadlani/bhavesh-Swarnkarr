import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const FacilityIcon = ({ type }) => {
  const icons = {
    laser: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    surgery: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>,
    light: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>,
    camera: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>,
    sparkle: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>,
    flask: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16.5h10"/></svg>,
  };
  return icons[type] || null;
};

const facilities = [
  { icon: 'laser', title: 'Advanced Laser Suite', desc: 'Latest generation laser systems for resurfacing and pigmentation.' },
  { icon: 'surgery', title: 'Dermatosurgery Unit', desc: 'Melanocyte transplants, skin grafting and minor surgeries.' },
  { icon: 'light', title: 'Phototherapy Chamber', desc: 'NB-UVB and PUVA therapy for vitiligo and psoriasis.' },
  { icon: 'camera', title: 'Digital Dermatoscopy', desc: 'High-res dermoscopy for mole mapping and detection.' },
  { icon: 'sparkle', title: 'Cosmetic Suite', desc: 'Chemical peels, microneedling, PRP and anti-ageing.' },
  { icon: 'flask', title: 'Allergy Testing Lab', desc: 'Comprehensive patch testing for contact dermatitis.' },
];

export default function Clinic() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="clinic" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1340px] mx-auto px-5 md:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-teal text-xs font-bold uppercase tracking-[0.15em]">Our Clinic</span>
            <h2 className="font-[Outfit] text-3xl md:text-[40px] font-bold text-dark mt-2 mb-5 leading-tight">
              Swarnkar Super<br /> Speciality Centre
            </h2>
            <p className="text-grey-600 text-sm leading-relaxed mb-8 max-w-md">
              A state-of-the-art dermatology centre in Indore equipped with world-class facilities and cutting-edge medical technology for comprehensive skin care.
            </p>

            {/* Images */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl overflow-hidden img-zoom">
                <img src="/images/clinic-building.png" alt="Clinic" className="w-full h-48 object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden img-zoom">
                <img src="/images/clinic-interior.png" alt="Interior" className="w-full h-48 object-cover" />
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 mt-5 bg-grey-100 rounded-xl p-4">
              <div className="w-10 h-10 rounded-lg bg-teal flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <div className="text-sm font-bold text-dark">Indore, Madhya Pradesh</div>
                <div className="text-xs text-grey-500">Mon – Sat · 10 AM – 7 PM</div>
              </div>
            </div>
          </motion.div>

          {/* Right — Facility Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {facilities.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: 0.2 + i * 0.06 }}
                className="bg-grey-100 rounded-2xl p-5 hover:bg-teal-light transition-colors group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-3 text-teal-dark group-hover:text-teal transition-colors">
                  <FacilityIcon type={f.icon} />
                </div>
                <h4 className="font-[Outfit] font-bold text-dark text-sm mb-1 group-hover:text-teal transition-colors">{f.title}</h4>
                <p className="text-grey-500 text-xs leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
