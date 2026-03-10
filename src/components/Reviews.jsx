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
    <section id="reviews" className="bg-cream py-20 lg:py-28">
      <div className="max-w-[1340px] mx-auto px-5 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-teal text-xs font-bold uppercase tracking-[0.15em]">Patient Reviews</span>
            <h2 className="font-[Outfit] text-3xl md:text-[42px] font-bold text-dark mt-2 leading-tight">
              Trusted by thousands<br className="hidden md:block" /> across India
            </h2>
          </div>
          <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              ))}
            </div>
            <span className="text-dark text-sm font-bold">4.9</span>
            <span className="text-grey-500 text-xs">· 2,500+ reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all"
            >
              {/* Quote icon */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-teal/20 mb-3">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" fill="currentColor"/>
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" fill="currentColor"/>
              </svg>

              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ))}
              </div>

              <p className="text-grey-700 text-[13px] leading-relaxed mb-5">"{r.text}"</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-bold text-white" style={{ backgroundColor: r.color }}>
                    {r.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <div className="text-dark text-sm font-semibold">{r.name}</div>
                    <div className="text-grey-500 text-[11px]">{r.loc}</div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-teal bg-teal-light px-2.5 py-1 rounded-full">{r.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
