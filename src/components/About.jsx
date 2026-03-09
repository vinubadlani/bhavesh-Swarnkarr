import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const IconTrophy = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-teal">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);
const IconMicroscope = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-teal">
    <path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>
  </svg>
);
const IconMedical = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-teal">
    <path d="M8 2v4"/><path d="M16 2v4"/><path d="M12 10v6"/><path d="M9 13h6"/><rect x="4" y="4" width="16" height="18" rx="2"/><path d="M4 8h16"/>
  </svg>
);
const IconGrad = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-teal">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5"/>
  </svg>
);

const highlights = [
  { icon: <IconTrophy />, text: '30+ Years of Clinical Practice' },
  { icon: <IconMicroscope />, text: 'Pioneer in Vitiligo Research' },
  { icon: <IconMedical />, text: 'Expert in Pigment Disorders' },
  { icon: <IconGrad />, text: 'MBBS, DVD, DNB, MNAMS' },
];

const timeline = [
  { year: '1990', title: 'MBBS', sub: 'Bachelor of Medicine & Surgery' },
  { year: '1994', title: 'DVD (Dermatology)', sub: 'Diploma in Venereology & Dermatology' },
  { year: '1998', title: 'DNB (Dermatology)', sub: 'Diplomate of National Board' },
  { year: '2002', title: 'MNAMS', sub: 'Member, National Academy of Medical Sciences' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="bg-teal-deep py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1340px] mx-auto px-5 md:px-8" ref={ref}>
        {/* Top Row */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-teal text-xs font-bold uppercase tracking-[0.15em] opacity-80">About the Doctor</span>
            <h2 className="font-[Outfit] text-3xl md:text-[42px] font-bold text-white mt-3 mb-6 leading-tight">
              Why people trust<br /> our dermatologist
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-8 max-w-lg">
              Dr Bhavesh Swarnkar is one of Indore's most respected dermatologists with over three decades of dedicated practice. His pioneering work in pigment disorders, vitiligo research and advanced dermatological treatments has transformed the lives of over 50,000 patients.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div key={h.text} className="flex items-center gap-3 bg-white/8 rounded-xl px-4 py-3">
                  <span className="flex-shrink-0">{h.icon}</span>
                  <span className="text-white/80 text-[13px] font-medium">{h.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="rounded-2xl overflow-hidden">
              <img src="/images/consultation.png" alt="Consultation" className="w-full h-56 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden mt-8">
              <img src="/images/hero-doctor.png" alt="Dr Bhavesh" className="w-full h-56 object-cover object-top" />
            </div>
            <div className="rounded-2xl overflow-hidden col-span-2">
              <img src="/images/clinic-modern.png" alt="Modern clinic" className="w-full h-48 object-cover" />
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="font-[Outfit] text-xl font-bold text-white mb-8">Academic Journey</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {timeline.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className="bg-white/8 rounded-2xl p-5 hover:bg-white/12 transition-colors"
              >
                <span className="text-teal text-xs font-bold">{t.year}</span>
                <h4 className="text-white font-[Outfit] font-bold text-base mt-2 mb-1">{t.title}</h4>
                <p className="text-white/50 text-[13px]">{t.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
