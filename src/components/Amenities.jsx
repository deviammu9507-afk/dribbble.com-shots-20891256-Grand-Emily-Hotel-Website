import { motion } from 'framer-motion';

const AMENITIES = [
    {
        icon: '(01)',
        title: 'Signature Spa',
        desc: 'Botanical infusions and sensory rituals designed for deep restoration.',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200',
    },
    {
        icon: '(02)',
        title: 'Vynnyky Dining',
        desc: 'An exploration of local terroir through avant-garde culinary techniques.',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200',
    },
    {
        icon: '(03)',
        title: 'Infinity Pool',
        desc: 'A serene aquatic sanctuary overlooking the ancient sycamore atrium.',
        image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200',
    },
];

export default function Amenities() {
    return (
        <section className="py-32 bg-black-rich text-white overflow-hidden" id="amenities">
            <div className="container px-8 md:px-16">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div className="max-w-2xl">
                        <h3 className="text-[9px] uppercase tracking-[0.4em] text-white/40 mb-8">Refined Facilities</h3>
                        <h2 className="text-5xl md:text-7xl font-serif leading-tight">
                            BEYOND <br />
                            <span className="italic font-light">EXCELLENCE</span>
                        </h2>
                    </div>
                    <p className="text-white/60 text-sm max-w-xs leading-relaxed uppercase tracking-widest font-light">
                        Each facility at Emily Hotel is a curated experience of luxury and tranquility.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {AMENITIES.map((amenity, i) => (
                        <motion.div
                            key={amenity.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: i * 0.2 }}
                            className="group relative h-[600px] overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-black-rich/20 group-hover:bg-black-rich/40 transition-colors z-10" />
                            <img
                                src={amenity.image}
                                alt={amenity.title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                                <span className="text-[9px] uppercase tracking-[0.4em] text-white/60 mb-4">{amenity.icon}</span>
                                <h4 className="text-3xl font-serif text-white mb-6 uppercase tracking-wider">{amenity.title}</h4>
                                <div className="h-[1px] w-12 bg-white/40 group-hover:w-full transition-all duration-700 mb-6" />
                                <p className="text-sm text-white/70 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-700">
                                    {amenity.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
