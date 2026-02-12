import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

const NAV_LINKS = [
    { label: 'The Hotel', href: '#overview' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-charcoal/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container flex items-center justify-between px-6 md:px-12">
                <a href="#" className="relative z-50 group flex items-center gap-4">
                    <div className="w-[1px] h-8 bg-gold/40 group-hover:h-12 transition-all duration-500" />
                    <div>
                        <div className="font-serif text-2xl lg:text-3xl text-beige tracking-tight leading-none mb-1">Grand Emily</div>
                        <div className="text-[9px] uppercase tracking-[0.4em] text-gold/80 font-medium">
                            Hotel & Residences
                        </div>
                    </div>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm uppercase tracking-widest text-beige/80 hover:text-gold transition-colors text-[11px]"
                        >
                            {link.label}
                        </a>
                    ))}
                    <button
                        onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                        className="bg-gold text-white px-6 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-gold-dark transition-all duration-300"
                    >
                        Book Now
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden relative z-50 p-2 space-y-1.5"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <motion.div
                        animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                        className="w-8 h-[1px] bg-beige"
                    />
                    <motion.div
                        animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="w-8 h-[1px] bg-beige"
                    />
                    <motion.div
                        animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                        className="w-8 h-[1px] bg-beige"
                    />
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 bg-charcoal z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
                        >
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="font-serif text-3xl text-beige hover:text-gold transition-colors"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <button className="bg-gold text-white px-8 py-3 text-sm uppercase tracking-widest mt-4">
                                Book Your Stay
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
}
