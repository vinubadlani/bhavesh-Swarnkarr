import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const reviews = [
  { name: 'Rajesh M.', loc: 'Indore', tag: 'Vitiligo', text: "Dr Swarnkar's vitiligo treatment has been life-changing. His phototherapy protocol and melanocyte transplant gave me incredible repigmentation results.", color: '#8B5CF6' },
  { name: 'Priya S.', loc: 'Bhopal', tag: 'Acne', text: 'I suffered from cystic acne for 5 years. Dr Swarnkar cleared my skin within 6 months with his combination treatment approach.', color: '#EC4899' },
  { name: 'Amit K.', loc: 'Ujjain', tag: 'Hair Loss', text: 'The PRP therapy designed by Dr Swarnkar showed remarkable results. His clinic has the latest technology and very professional staff.', color: '#10B981' },
  { name: 'Sunita G.', loc: 'Dewas', tag: 'Melasma', text: "My stubborn melasma patches reduced dramatically with laser toning and medical-grade treatments. Absolutely world-class clinic.", color: '#F59E0B' },
  { name: 'Vikram P.', loc: 'Indore', tag: 'Psoriasis', text: "Methodical and evidence-based approach to my psoriasis gave me tremendous relief. The phototherapy sessions are comfortable and effective.", color: '#3B82F6' },
  { name: 'Neha R.', loc: 'Ratlam', tag: 'Allergy', text: 'First doctor to properly diagnose my chronic urticaria with comprehensive testing. His treatment plan brought lasting relief.', color: '#EF4444' },
];

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="reviews" className="bg-teal-deep py-20 lg:py-28">
      <div className="max-w-[1340px] mx-auto px-5 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-teal text-xs font-bold uppercase tracking-[0.15em] opacity-80">Patient Reviews</span>
            <h2 className="font-[Outfit] text-3xl md:text-[42px] font-bold text-white mt-2 leading-tight">
              Trusted by thousands<br className="hidden md:block" /> across India
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            ))}
            <span className="text-white/60 text-sm ml-2">4.9 avg · 2,500+ reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-white/8 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/12 transition-colors"
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} width="13" height="13" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ))}
              </div>
              <p className="text-white/75 text-[13px] leading-relaxed mb-5">"{r.text}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white" style={{ backgroundColor: r.color }}>
                    {r.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{r.name}</div>
                    <div className="text-white/40 text-[11px]">{r.loc}</div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-teal bg-teal/15 px-2.5 py-1 rounded-md">{r.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
