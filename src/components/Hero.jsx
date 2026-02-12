import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const heroRef = useRef(null);
    const bgRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax background with subtle zoom out
            gsap.fromTo(bgRef.current,
                { scale: 1.2, yPercent: 0 },
                {
                    scale: 1,
                    yPercent: 15,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true
                    }
                }
            );

            // Text fade out and move up on scroll
            gsap.to(textRef.current, {
                opacity: 0,
                y: -100,
                ease: 'power1.inOut',
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'center top',
                    scrub: true
                }
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="relative h-screen w-full overflow-hidden" id="hero">
            {/* Background Image Container */}
            <div
                ref={bgRef}
                className="absolute inset-0 z-0 h-full w-full"
            >
                <img
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920"
                    alt="Grand Emily Hotel exterior"
                    className="h-full w-full object-cover brightness-[0.6] scale-110"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal" />
            </div>

            {/* Content */}
            <div ref={textRef} className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                >
                    <p className="text-gold text-xs md:text-sm uppercase tracking-[0.5em] mb-8 font-medium">
                        Welcome to a sanctuary of refinement
                    </p>
                    <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] text-beige mb-8 leading-[1.1] tracking-tight">
                        GRAND <span className="italic font-light">EMILY</span>
                    </h1>

                    <div className="flex items-center justify-center gap-6 mb-12">
                        <div className="w-12 h-[1px] bg-gold/50" />
                        <p className="text-beige/60 text-sm md:text-base uppercase tracking-[0.3em] font-light">
                            Hotel & Residences
                        </p>
                        <div className="w-12 h-[1px] bg-gold/50" />
                    </div>
                </motion.div>

                {/* Booking Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
                    className="bg-charcoal/40 backdrop-blur-xl p-2 rounded-full border border-white/10 flex flex-wrap md:flex-nowrap items-center gap-1 shadow-3xl max-w-4xl w-full mx-auto"
                >
                    <div className="flex-1 px-8 py-4 border-r border-white/5 text-left cursor-pointer hover:bg-white/5 transition-colors rounded-l-full group">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-gold/80 mb-1.5 group-hover:text-gold">Arrival</span>
                        <div className="text-sm text-beige font-medium">Oct 24, 2026</div>
                    </div>
                    <div className="flex-1 px-8 py-4 border-r border-white/5 text-left cursor-pointer hover:bg-white/5 transition-colors group">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-gold/80 mb-1.5 group-hover:text-gold">Departure</span>
                        <div className="text-sm text-beige font-medium">Oct 29, 2026</div>
                    </div>
                    <div className="flex-1 px-8 py-4 border-r border-white/5 text-left cursor-pointer hover:bg-white/5 transition-colors group">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-gold/80 mb-1.5 group-hover:text-gold">Guests</span>
                        <div className="text-sm text-beige font-medium">2 Adults, 1 Room</div>
                    </div>
                    <button className="bg-beige text-charcoal px-10 py-5 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-all hover:scale-[1.02] active:scale-95 ml-2 shadow-lg">
                        Let's Go
                    </button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1, delay: 2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4"
            >
                <div className="w-[1px] h-24 bg-gradient-to-b from-gold/50 to-transparent relative overflow-hidden">
                    <motion.div
                        animate={{ y: [0, 96] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-0 left-0 w-full h-1/3 bg-white/40"
                    />
                </div>
            </motion.div>
        </section>
    );
}
