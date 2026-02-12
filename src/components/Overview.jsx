import { motion } from 'framer-motion';

const IMAGES = [
    "https://images.unsplash.com/photo-1582719478237-afcb355ce47b?auto=format&fit=crop&q=80&w=1200", // Bedroom
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200", // Lounge
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200", // Spa/Bath
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1200", // Room detail
];

export default function Overview() {
    return (
        <section className="py-32 bg-beige overflow-hidden" id="overview">
            <div className="container px-8 md:px-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                    {/* Left: Text Content */}
                    <div className="flex flex-col gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            <h3 className="text-[10px] uppercase tracking-[0.4em] text-primary-dark/60 mb-8">About the resort</h3>
                            <h2 className="text-5xl md:text-7xl font-serif text-primary-dark mb-10 leading-tight">
                                AN OASIS OF <br />
                                REFINED CALM
                            </h2>
                            <div className="h-[1px] w-24 bg-primary-dark/20 mb-12" />
                            <p className="text-primary-dark/80 text-lg leading-relaxed font-light max-w-md">
                                Experience the harmony of contemporary design and timeless luxury. Every space at Emily Hotel is crafted to evoke a sense of tranquility and inspiration.
                            </p>
                        </motion.div>

                        {/* Quote/Subtext */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="pl-8 border-l border-primary-dark/10"
                        >
                            <p className="text-primary-dark/60 italic text-base leading-relaxed">
                                "We wanted to create a place where the air feels different—where the architecture itself becomes a form of hospitality."
                            </p>
                            <span className="block mt-4 text-[9px] uppercase tracking-widest text-primary-dark/40 font-bold">— YOD Group, Architects</span>
                        </motion.div>
                    </div>

                    {/* Right: Image Collage */}
                    <div className="relative h-[600px] md:h-[800px]">
                        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-full">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2 }}
                                className="col-span-1 row-span-1 overflow-hidden"
                            >
                                <img src={IMAGES[0]} alt="Interior 1" className="w-full h-full object-cover" />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2, delay: 0.2 }}
                                className="col-span-1 row-span-2 overflow-hidden"
                            >
                                <img src={IMAGES[1]} alt="Interior 2" className="w-full h-full object-cover" />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2, delay: 0.4 }}
                                className="col-span-1 row-span-1 overflow-hidden"
                            >
                                <img src={IMAGES[2]} alt="Interior 3" className="w-full h-full object-cover" />
                            </motion.div>
                        </div>

                        {/* Overlapping floating image */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.6 }}
                            className="absolute -bottom-10 -left-10 w-1/2 h-1/3 shadow-2xl overflow-hidden hidden md:block"
                        >
                            <img src={IMAGES[3]} alt="Interior 4" className="w-full h-full object-cover" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
