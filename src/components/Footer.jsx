import { motion } from 'framer-motion';

const marqueeItems = [
  'DERMATOLOGY EXPERT',
  'VITILIGO SPECIALIST',
  'ACNE TREATMENT',
  'HAIR RESTORATION',
  'MELASMA THERAPY',
  'LASER PROCEDURES',
  'SKIN ALLERGY CARE',
  'SCAR REVISION',
  'PRP THERAPY',
  'DERMATOSURGERY',
];

export default function Footer() {
  const go = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      {/* Marquee */}
      <div className="bg-teal py-5 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-white/90 font-[Outfit] text-xl md:text-2xl font-bold mx-8 flex items-center gap-4">
              {item}
              <span className="text-white/30">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-dark py-20 text-center">
        <div className="max-w-[600px] mx-auto px-6">
          <h2 className="font-[Outfit] text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to transform<br /> your skin health?
          </h2>
          <p className="text-white/50 text-sm mb-8 max-w-md mx-auto">
            Book a consultation with Dr Bhavesh Swarnkar and take the first step towards healthier, more radiant skin.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/919876543210?text=Hello%20Dr%20Swarnkar%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal text-white font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-teal-dark transition-colors cursor-pointer"
            >
              Book on WhatsApp
            </a>
            <button
              onClick={() => go('#services')}
              className="border-2 border-white/20 text-white font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-white hover:text-dark transition-all cursor-pointer"
            >
              View Treatments
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark border-t border-white/6 py-14 px-5 md:px-8">
        <div className="max-w-[1340px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-teal flex items-center justify-center">
                  <span className="text-white text-sm font-bold">B</span>
                </div>
                <span className="font-[Outfit] font-bold text-white text-sm">Dr Bhavesh Swarnkar</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                30+ years of pioneering dermatological research and clinical excellence in Indore, India.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2.5">
                {[['Home', '#hero'], ['Services', '#services'], ['About', '#about'], ['Results', '#results'], ['Reviews', '#reviews']].map(([n, h]) => (
                  <a key={n} href={h} onClick={(e) => { e.preventDefault(); go(h); }} className="text-white/40 text-sm hover:text-teal transition-colors cursor-pointer">{n}</a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white mb-4">Treatments</h4>
              <div className="flex flex-col gap-2.5 text-white/40 text-sm">
                <span>Acne Treatment</span>
                <span>Vitiligo Therapy</span>
                <span>Melasma Care</span>
                <span>Hair Restoration</span>
                <span>Laser Therapy</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white mb-4">Contact</h4>
              <div className="flex flex-col gap-3 text-white/40 text-sm">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-teal flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Swarnkar Super Speciality Centre, Indore, MP
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-teal flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Mon – Sat: 10 AM – 7 PM
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-white/6 mb-6" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/25 text-xs">© {new Date().getFullYear()} Dr Bhavesh Swarnkar. All rights reserved.</p>
            <p className="text-white/25 text-xs">Swarnkar Super Speciality Centre, Indore</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919876543210?text=Hello%20Dr%20Swarnkar%2C%20I%20would%20like%20to%20book%20a%20consultation."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 w-[52px] h-[52px] bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(37,211,102,0.35)] hover:scale-110 transition-transform cursor-pointer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      aria-label="WhatsApp"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </motion.a>
  );
}
