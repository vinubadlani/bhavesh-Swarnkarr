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
            <span key={i} className="text-white font-[Outfit] text-xl md:text-2xl font-bold mx-8 flex items-center gap-6">
              {item}
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="3" fill="white" opacity="0.35"/></svg>
            </span>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#0A0A0A] py-24 text-center relative overflow-hidden">
        {/* Subtle bg pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        <div className="max-w-[620px] mx-auto px-6 relative">
          <div className="inline-flex items-center gap-2 bg-white/[0.06] text-white/60 text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-white/[0.06]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Appointments Open
          </div>
          <h2 className="font-[Outfit] text-3xl md:text-[44px] font-bold text-white mb-5 leading-tight">
            Ready to transform<br /> your skin health?
          </h2>
          <p className="text-white/40 text-sm mb-10 max-w-md mx-auto leading-relaxed">
            Book a consultation with Dr Bhavesh Swarnkar and take the first step towards healthier, more radiant skin.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/919876543210?text=Hello%20Dr%20Swarnkar%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal text-white font-semibold text-sm px-8 py-4 rounded-full hover:bg-teal-dark transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Book on WhatsApp
            </a>
            <button
              onClick={() => go('#services')}
              className="border border-white/15 text-white/70 font-semibold text-sm px-8 py-4 rounded-full hover:bg-white/5 hover:text-white transition-all cursor-pointer"
            >
              Explore Treatments →
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#050505] py-16 px-5 md:px-8">
        <div className="max-w-[1340px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-full bg-teal flex items-center justify-center">
                  <span className="text-white text-sm font-bold">B</span>
                </div>
                <div>
                  <div className="font-[Outfit] font-bold text-white text-[15px]">Dr Bhavesh Swarnkar</div>
                  <div className="text-[10px] text-teal font-semibold uppercase tracking-[0.1em]">Senior Dermatologist</div>
                </div>
              </div>
              <p className="text-white/30 text-[13px] leading-relaxed mb-5">
                Over 30 years of pioneering dermatological research and clinical excellence in Indore, India.
              </p>
              {/* Social placeholders */}
              <div className="flex gap-2">
                {['facebook', 'instagram', 'youtube'].map((s) => (
                  <a key={s} href="#" className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-white/30 hover:bg-teal hover:text-white transition-all cursor-pointer">
                    {s === 'facebook' && <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>}
                    {s === 'instagram' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>}
                    {s === 'youtube' && <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#050505"/></svg>}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50 mb-5">Quick Links</h4>
              <div className="flex flex-col gap-3">
                {[['Home', '#hero'], ['Services', '#services'], ['About', '#about'], ['Results', '#results'], ['Reviews', '#reviews'], ['Clinic', '#clinic']].map(([n, h]) => (
                  <a key={n} href={h} onClick={(e) => { e.preventDefault(); go(h); }} className="text-white/30 text-[13px] hover:text-teal transition-colors cursor-pointer hover:translate-x-1 transform duration-200">{n}</a>
                ))}
              </div>
            </div>

            {/* Treatments */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50 mb-5">Treatments</h4>
              <div className="flex flex-col gap-3 text-white/30 text-[13px]">
                <span>Acne Treatment</span>
                <span>Vitiligo Therapy</span>
                <span>Melasma Care</span>
                <span>Hair Restoration</span>
                <span>Laser Skin Therapy</span>
                <span>Scar Revision</span>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50 mb-5">Contact Us</h4>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0D7C66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <div className="text-white/50 text-[13px] leading-relaxed">Swarnkar Super Speciality Centre, Indore, MP</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0D7C66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <span className="text-white/50 text-[13px]">Mon – Sat · 10:00 AM – 7:00 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0D7C66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  </div>
                  <span className="text-white/50 text-[13px]">Call for Appointment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/20 text-[11px]">© {new Date().getFullYear()} Dr Bhavesh Swarnkar. All rights reserved.</p>
            <div className="flex items-center gap-4 text-white/20 text-[11px]">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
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
