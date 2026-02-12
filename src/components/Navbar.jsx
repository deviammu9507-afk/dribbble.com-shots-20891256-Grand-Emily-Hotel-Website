import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-black-rich/20 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-8'
                }`}
        >
            <div className="container-fluid px-8 md:px-16 flex items-center justify-between">
                {/* Left: Menu */}
                <div className="flex-1 flex items-center">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="group flex items-center gap-3 text-white focus:outline-none"
                    >
                        <div className="relative w-6 h-[2px] bg-white transition-all group-hover:w-8">
                            <div className="absolute top-[-6px] left-0 w-full h-full bg-white transition-all group-hover:w-6" />
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.3em] font-medium hidden sm:inline-block">Menu</span>
                    </button>
                </div>

                {/* Center: Logo */}
                <div className="flex-none">
                    <a href="/" className="group text-center">
                        <h1 className="text-white text-xl md:text-2xl tracking-[0.4em] font-serif transition-all group-hover:tracking-[0.5em]">
                            Emily Hotel
                        </h1>
                    </a>
                </div>

                {/* Right: Actions */}
                <div className="flex-1 flex items-center justify-end gap-8">
                    <a
                        href="#locations"
                        className="text-white text-[10px] uppercase tracking-[0.2em] font-medium hover:text-primary-light transition-colors hidden md:block"
                    >
                        Our Locations
                    </a>
                    <div className="h-10 w-[1px] bg-white/20 hidden md:block" />
                    <button className="text-white text-[10px] uppercase tracking-[0.2em] font-medium hover:text-primary-light transition-colors">
                        Book Now
                    </button>
                </div>
            </div>

            {/* Mobile/Overlay Menu Placeholder */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black-rich z-[60] flex flex-col items-center justify-center"
                    >
                        <button
                            onClick={() => setMenuOpen(false)}
                            className="absolute top-10 right-10 text-white text-[10px] uppercase tracking-[0.3em]"
                        >
                            Close
                        </button>
                        <div className="flex flex-col gap-8 text-center">
                            {['The Hotel', 'Amenities', 'Rooms', 'Dining', 'Wellness'].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="text-white text-4xl md:text-6xl font-serif hover:text-primary-light transition-colors"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
