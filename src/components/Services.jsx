import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  { title: 'Acne Treatment', desc: 'Advanced protocols for cystic acne, hormonal breakouts using chemical peels, laser therapy and oral retinoids.', img: '/images/treatment-acne.png', span: '' },
  { title: 'Vitiligo Therapy', desc: 'Pioneering vitiligo care with phototherapy, melanocyte transplantation and immunomodulation for repigmentation.', img: '/images/treatment-vitiligo.png', span: 'md:col-span-2' },
  { title: 'Melasma Treatment', desc: 'Pigmentation correction with depigmenting agents, chemical peels and laser toning for lasting results.', img: '/images/treatment-facial.png', span: 'md:col-span-2' },
  { title: 'Hair Loss Treatment', desc: 'PRP therapy, mesotherapy, minoxidil protocols and advanced trichological evaluation for restoration.', img: '/images/treatment-hair.png', span: '' },
  { title: 'Laser Skin Therapy', desc: 'State-of-the-art laser procedures for resurfacing, scar reduction, tattoo removal and rejuvenation.', img: '/images/treatment-laser.png', span: '' },
  { title: 'Scar Revision', desc: 'Multi-modal scar management with fractional lasers, microneedling, subcision and PRP injections.', img: '/images/skin-closeup.png', span: '' },
  { title: 'Skin Allergy Care', desc: 'Comprehensive diagnosis of eczema, urticaria and contact dermatitis with patch testing and therapy.', img: '/images/consultation.png', span: '' },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="services" className="bg-cream py-20 lg:py-28">
      <div className="max-w-[1340px] mx-auto px-5 md:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-teal text-xs font-bold uppercase tracking-[0.15em]">Our Services</span>
            <h2 className="font-[Outfit] text-3xl md:text-[42px] font-bold text-dark mt-2 leading-tight">
              Comprehensive dermatology<br className="hidden md:block" /> treatments & solutions
            </h2>
          </div>
          <p className="text-grey-600 text-sm max-w-sm leading-relaxed">
            Powered by 30+ years of clinical excellence and the latest in medical technology for your skin health.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer img-zoom ${s.span}`}
              style={{ minHeight: i < 2 ? '320px' : i < 4 ? '280px' : '260px' }}
            >
              <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-dark/30 group-hover:bg-dark/50 transition-all duration-500" />

              {/* Content overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform group-hover:-translate-y-2 transition-transform duration-400">
                  <h3 className="text-white font-[Outfit] text-xl font-bold mb-1.5">{s.title}</h3>
                  <p className="text-white/80 text-[13px] leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    {s.desc}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-3 text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
