import AnimatedSection from './AnimatedSection';
import { motion } from 'framer-motion';

const AMENITIES = [
    {
        icon: 'SPA',
        title: 'Grand Spa',
        desc: 'Rejuvenate your senses with bespoke botanical treatments.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
    },
    {
        icon: 'DINE',
        title: 'Table Emily',
        desc: 'A Michelin-starred odyssey of seasonal flavors.',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200',
    },
    {
        icon: 'POOL',
        title: 'Sky Pool',
        desc: 'Swim in the clouds with panoramic horizon views.',
        image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200',
    },
];

export default function Amenities() {
    return (
        <section className="py-32 bg-beige text-charcoal overflow-hidden" id="amenities">
            <div className="container px-6 md:px-12">
                <AnimatedSection className="text-center mb-24">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-gold-dark mb-6 font-semibold">Exquisite Facilities</p>
                    <h2 className="font-serif text-5xl md:text-7xl mb-10 leading-tight">Curated <span className="italic font-light">Experiences</span></h2>
                    <div className="w-24 h-[1px] bg-gold-dark/30 mx-auto" />
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {AMENITIES.map((amenity, i) => (
                        <AmenityCard key={amenity.title} amenity={amenity} delay={i * 0.2} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function AmenityCard({ amenity, delay }) {
    return (
        <AnimatedSection
            delay={delay}
            className="group relative h-[600px] overflow-hidden rounded-sm cursor-pointer shadow-2xl"
        >
            <div className="absolute inset-0 bg-charcoal/30 group-hover:bg-charcoal/50 transition-colors duration-1000 z-10" />
            <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                src={amenity.image}
                alt={amenity.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
            />

            <div className="absolute inset-0 z-20 flex flex-col justify-end p-10 text-white translate-y-8 group-hover:translate-y-0 transition-transform duration-1000">
                <div className="text-gold/80 text-[10px] uppercase tracking-[0.3em] font-medium mb-4">{amenity.icon}</div>
                <h3 className="font-serif text-3xl mb-4">{amenity.title}</h3>
                <div className="w-12 h-[1px] bg-white/40 mb-6 group-hover:w-full transition-all duration-1000" />
                <p className="text-white/70 text-sm font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-200">
                    {amenity.desc}
                </p>
            </div>
        </AnimatedSection>
    );
}
