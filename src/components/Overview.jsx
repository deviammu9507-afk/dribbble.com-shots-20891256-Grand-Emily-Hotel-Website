import AnimatedSection from './AnimatedSection';
import { motion } from 'framer-motion';

const STATS = [
    { number: '150+', label: 'Luxury Suites' },
    { number: '45', label: 'Legacy of Excellence' },
    { number: '5★', label: 'Bespoke Experience' },
];

export default function Overview() {
    return (
        <section className="py-32 bg-charcoal text-beige overflow-hidden relative" id="overview">
            <div className="container px-6 md:px-12">
                <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">

                    {/* Text Column */}
                    <div className="w-full lg:w-1/2">
                        <AnimatedSection>
                            <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-8 font-medium">Timeless Legacy</p>
                            <h2 className="font-serif text-5xl md:text-7xl mb-10 leading-[1.1]">
                                A Sanctuary of <br />
                                <span className="italic font-light text-white/95">Refined Living</span>
                            </h2>
                            <div className="w-24 h-[1px] bg-gold/40 mb-12" />
                            <p className="text-beige/70 text-lg md:text-xl leading-relaxed font-light mb-16 max-w-xl">
                                Nestled in the heart of the city, The Grand Emily has been a beacon
                                of refined hospitality for over four decades. Our architectural
                                masterpiece combines historical grandeur with modern minimalism.
                            </p>

                            <div className="flex gap-16 border-t border-white/5 pt-12">
                                {STATS.map((stat) => (
                                    <div key={stat.label}>
                                        <div className="font-serif text-4xl text-gold mb-3">{stat.number}</div>
                                        <div className="text-[9px] uppercase tracking-[0.3em] text-beige/50 font-medium">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Image Column */}
                    <div className="w-full lg:w-1/2 relative group">
                        <AnimatedSection delay={0.3} className="relative z-10 overflow-hidden">
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1920"
                                alt="Elegant hotel lobby"
                                className="w-full h-[700px] object-cover rounded-sm shadow-3xl brightness-90 group-hover:brightness-100 transition-all duration-1000"
                                loading="lazy"
                            />
                            {/* Decorative Frame */}
                            <div className="absolute -top-6 -right-6 w-full h-full border-[0.5px] border-gold/20 -z-10 group-hover:top-0 group-hover:right-0 transition-all duration-1000" />
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    );
}
