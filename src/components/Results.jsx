import { motion, useInView } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';

const results = [
  { title: 'Severe Acne Clearance', duration: '6 Months', desc: 'Complete clearance of cystic acne with combination therapy protocol.', beforeBg: '#FEE2E2', afterBg: '#D1FAE5', beforeC: '#DC2626', afterC: '#059669' },
  { title: 'Vitiligo Repigmentation', duration: '12 Months', desc: 'Significant repigmentation with phototherapy and melanocyte transplant.', beforeBg: '#FEF3C7', afterBg: '#DBEAFE', beforeC: '#D97706', afterC: '#2563EB' },
  { title: 'Melasma Correction', duration: '4 Months', desc: 'Visible pigmentation reduction with laser toning and medical peels.', beforeBg: '#FCE7F3', afterBg: '#E0F2FE', beforeC: '#DB2777', afterC: '#0284C7' },
];

function Slider({ r }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const move = useCallback((x) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos(Math.max(5, Math.min(95, ((x - rect.left) / rect.width) * 100)));
  }, []);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
      <div
        ref={ref}
        className="relative h-60 cursor-col-resize select-none"
        onMouseDown={() => { dragging.current = true; }}
        onMouseUp={() => { dragging.current = false; }}
        onMouseLeave={() => { dragging.current = false; }}
        onMouseMove={(e) => dragging.current && move(e.clientX)}
        onTouchMove={(e) => move(e.touches[0].clientX)}
        onClick={(e) => move(e.clientX)}
      >
        <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: r.beforeBg }}>
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-2 flex items-center justify-center" style={{ backgroundColor: r.beforeC + '18' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={r.beforeC} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            </div>
            <span className="text-sm font-bold" style={{ color: r.beforeC }}>Before</span>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: r.afterBg, clipPath: `inset(0 0 0 ${pos}%)` }}>
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-2 flex items-center justify-center" style={{ backgroundColor: r.afterC + '18' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={r.afterC} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <span className="text-sm font-bold" style={{ color: r.afterC }}>After</span>
          </div>
        </div>
        <div className="absolute top-0 bottom-0 w-[2px] bg-white z-10" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-lg border border-grey-200 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-[Outfit] font-bold text-dark text-sm">{r.title}</h4>
          <span className="text-[11px] font-semibold text-teal bg-teal-light px-2.5 py-1 rounded-md">{r.duration}</span>
        </div>
        <p className="text-grey-500 text-xs">{r.desc}</p>
      </div>
    </div>
  );
}

export default function Results() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="results" className="bg-grey-100 py-20 lg:py-28">
      <div className="max-w-[1340px] mx-auto px-5 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-teal text-xs font-bold uppercase tracking-[0.15em]">Patient Results</span>
          <h2 className="font-[Outfit] text-3xl md:text-[42px] font-bold text-dark mt-2">
            Transformative outcomes
          </h2>
          <p className="text-grey-600 text-sm mt-2 max-w-md mx-auto">Drag the slider to explore treatment results achieved by Dr Swarnkar.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {results.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Slider r={r} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
