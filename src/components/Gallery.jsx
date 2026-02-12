import AnimatedSection from './AnimatedSection';
import { motion } from 'framer-motion';

const GALLERY_ITEMS = [
    {
        label: 'The Grand Lobby',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
        span: 'col-span-1 md:col-span-2 row-span-2'
    },
    {
        label: 'Presidential Suite',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200',
        span: 'col-span-1'
    },
    {
        label: 'The Restaurant',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200',
        span: 'col-span-1'
    },
    {
        label: 'Rooftop Pool',
        image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200',
        span: 'col-span-1'
    },
    {
        label: 'Wellness Spa',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200',
        span: 'col-span-1'
    },
];

export default function Gallery() {
    return (
        <section className="py-40 bg-charcoal text-beige overflow-hidden" id="gallery">
            <div className="container px-6 md:px-12">
                <AnimatedSection className="text-center mb-24">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-6 font-semibold">Visual Journey</p>
                    <h2 className="font-serif text-5xl md:text-7xl mb-10 leading-tight">The <span className="italic font-light">Elegance</span> Captured</h2>
                    <div className="w-24 h-[1px] bg-gold/30 mx-auto" />
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
                    {GALLERY_ITEMS.map((item, i) => (
                        <GalleryItem key={item.label} item={item} delay={i * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function GalleryItem({ item, delay }) {
    return (
        <AnimatedSection
            delay={delay}
            className={`group relative overflow-hidden rounded-sm cursor-pointer shadow-2xl ${item.span || 'col-span-1'}`}
        >
            <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/40 transition-colors duration-1000 z-10" />
            <motion.img
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                src={item.image}
                alt={item.label}
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
                loading="lazy"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000 transform translate-y-4 group-hover:translate-y-0">
                <span className="font-serif text-3xl text-white tracking-wide mb-4">
                    {item.label}
                </span>
                <div className="w-12 h-[1px] bg-gold group-hover:w-24 transition-all duration-1000" />
            </div>
        </AnimatedSection>
    );
}
