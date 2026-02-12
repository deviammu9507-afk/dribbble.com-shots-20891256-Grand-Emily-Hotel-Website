import { motion } from 'framer-motion';

const ROOMS = [
    {
        title: "Signature Suite",
        desc: "A harmonious blend of organic textures and minimalist design, offering an unparalleled sense of space.",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200",
    },
    {
        title: "Presidential Loft",
        desc: "The pinnacle of luxury, featuring panoramic views and bespoke furniture crafted from reclaimed sycamore.",
        image: "https://images.unsplash.com/photo-1582719478237-afcb355ce47b?auto=format&fit=crop&q=80&w=1200",
    }
];

export default function Rooms() {
    return (
        <section className="py-32 bg-beige overflow-hidden" id="rooms">
            <div className="container px-8 md:px-16">
                <div className="mb-24">
                    <h3 className="text-[9px] uppercase tracking-[0.4em] text-primary-dark/60 mb-6 font-medium">Accommodations</h3>
                    <h2 className="text-5xl md:text-8xl font-serif text-primary-dark tracking-tight leading-none">
                        REFINED <br />
                        <span className="italic font-light">SANCTUARIES</span>
                    </h2>
                </div>

                <div className="flex flex-col gap-32">
                    {ROOMS.map((room, i) => (
                        <div
                            key={room.title}
                            className={`flex flex-col md:flex-row items-center gap-16 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                        >
                            <motion.div
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.2 }}
                                className="w-full md:w-3/5 aspect-[16/9] overflow-hidden"
                            >
                                <img src={room.image} alt={room.title} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000" />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.3 }}
                                className="w-full md:w-2/5 flex flex-col gap-8"
                            >
                                <h4 className="text-4xl font-serif text-primary-dark uppercase tracking-widest">{room.title}</h4>
                                <p className="text-primary-dark/70 text-base leading-relaxed font-light">
                                    {room.desc}
                                </p>
                                <div className="flex items-center gap-6">
                                    <div className="h-[1px] w-12 bg-primary-dark/20" />
                                    <button className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary-dark hover:text-primary-light transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
