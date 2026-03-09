import { motion } from 'framer-motion';

export default function Hero() {
  const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative pt-[70px]">
      {/* Main Hero */}
      <div className="max-w-[1340px] mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[85vh] py-12 lg:py-0">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-teal-light text-teal text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal" />
              Trusted Dermatologist · Indore, India
            </div>

            <h1 className="font-[Outfit] text-[42px] md:text-[54px] lg:text-[62px] font-bold leading-[1.05] tracking-[-0.03em] text-dark mb-5">
              Expert skin care{' '}
              <span className="text-teal">for your health</span>{' '}
              and beauty
            </h1>

            <p className="text-grey-600 text-base lg:text-lg leading-relaxed max-w-md mb-8">
              Dr Bhavesh Swarnkar — Senior Dermatologist with 30+ years specialising in acne, melasma, vitiligo, hair loss and advanced skin treatments.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => go('#services')}
                className="bg-teal text-white font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-teal-dark transition-colors cursor-pointer"
              >
                Book Appointment
              </button>
              <button
                onClick={() => go('#about')}
                className="border-2 border-dark text-dark font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-dark hover:text-white transition-all cursor-pointer"
              >
                Learn More →
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 flex-wrap">
              {[
                { n: '30+', l: 'Years Experience' },
                { n: '50K+', l: 'Patients Treated' },
                { n: '100+', l: 'Procedures' },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-3xl font-[Outfit] font-bold text-dark">{s.n}</div>
                  <div className="text-xs text-grey-500 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-[28px] overflow-hidden">
              <img
                src="/images/hero-doctor.png"
                alt="Dr Bhavesh Swarnkar"
                className="w-full h-[500px] lg:h-[580px] object-cover object-top"
              />
              {/* Overlay card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-teal flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-dark">MBBS, DVD, DNB, MNAMS</div>
                  <div className="text-xs text-grey-500">Senior Consultant Dermatologist · Verified</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating small card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="absolute -left-6 top-16 bg-white rounded-2xl shadow-xl p-4 hidden lg:flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-light flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D7C66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <div className="text-lg font-bold text-dark">2,500+</div>
                <div className="text-[10px] text-grey-500">Happy Reviews</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bento Image Strip */}
      <div className="max-w-[1340px] mx-auto px-5 md:px-8 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { img: '/images/treatment-facial.png', label: 'Facial Treatment' },
            { img: '/images/consultation.png', label: 'Expert Consultation' },
            { img: '/images/treatment-laser.png', label: 'Laser Therapy' },
            { img: '/images/skin-closeup.png', label: 'Skin Analysis' },
          ].map((item) => (
            <div key={item.label} className="relative rounded-2xl overflow-hidden img-zoom cursor-pointer group">
              <img src={item.img} alt={item.label} className="w-full h-40 md:h-48 object-cover" />
              <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/40 transition-all" />
              <div className="absolute bottom-3 left-3">
                <span className="bg-white/90 backdrop-blur-sm text-dark text-[11px] font-semibold px-3 py-1.5 rounded-full">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
