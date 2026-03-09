import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { name: 'Home', href: '#hero' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Results', href: '#results' },
  { name: 'Clinic', href: '#clinic' },
  { name: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1340px] mx-auto px-5 md:px-8 flex items-center justify-between h-[70px]">
          {/* Logo */}
          <a href="#hero" onClick={(e) => { e.preventDefault(); go('#hero'); }} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-teal flex items-center justify-center">
              <span className="text-white text-sm font-bold">B</span>
            </div>
            <span className="font-[Outfit] font-bold text-base text-dark">Dr Bhavesh</span>
          </a>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                onClick={(e) => { e.preventDefault(); go(l.href); }}
                className="text-[13px] font-medium text-grey-600 hover:text-teal transition-colors cursor-pointer"
              >
                {l.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+919876543210" className="hidden md:flex items-center gap-2 text-[13px] font-medium text-grey-600 hover:text-teal transition-colors cursor-pointer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call Now
            </a>
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); go('#hero'); }}
              className="hidden md:inline-flex bg-teal text-white text-[13px] font-semibold px-5 py-2.5 rounded-full hover:bg-teal-dark transition-colors cursor-pointer"
            >
              Book Appointment
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] cursor-pointer"
              aria-label="Menu"
            >
              <motion.span animate={open ? { rotate: 45, y: 7 } : {}} className="block w-5 h-[2px] bg-dark rounded-full" />
              <motion.span animate={open ? { opacity: 0 } : {}} className="block w-5 h-[2px] bg-dark rounded-full" />
              <motion.span animate={open ? { rotate: -45, y: -7 } : {}} className="block w-5 h-[2px] bg-dark rounded-full" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white pt-[70px] lg:hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.name}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); go(l.href); }}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-xl font-[Outfit] font-semibold text-dark py-3 cursor-pointer hover:text-teal transition-colors"
                >
                  {l.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                href="#hero"
                onClick={(e) => { e.preventDefault(); go('#hero'); }}
                className="bg-teal text-white text-center font-semibold py-3.5 rounded-full mt-4 cursor-pointer"
              >
                Book Appointment
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
