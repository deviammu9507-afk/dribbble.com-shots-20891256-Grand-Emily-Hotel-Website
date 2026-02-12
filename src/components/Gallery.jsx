import { motion } from 'framer-motion';

export default function GuestArea() {
    return (
        <section className="relative py-32 bg-beige overflow-hidden min-h-screen" id="gallery">
            {/* Decorative Lines */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                <svg viewBox="0 0 1000 1000" className="w-full h-full text-primary-dark">
                    <circle
                        cx="200" cy="500" r="400"
                        fill="none" stroke="currentColor" strokeWidth="0.5"
                    />
                    <circle
                        cx="850" cy="800" r="300"
                        fill="none" stroke="currentColor" strokeWidth="0.5"
                    />
                </svg>
            </div>

            {/* Header text at edges */}
            <div className="absolute top-12 left-12 flex justify-between w-[calc(100%-6rem)] text-[9px] uppercase tracking-[0.3em] text-primary-dark/60 font-medium">
                <span>Emily Hotel, 2022</span>
                <span>(Hotel Objects)</span>
                <div className="text-right">
                    <span>(01) Lobby</span>
                    <br />
                    <span>Photos by YOD Group & Yevhenii Avramenko</span>
                </div>
            </div>

            <div className="container relative z-10 px-8 flex flex-col items-center">
                <div className="relative w-full flex items-center justify-center gap-8 md:gap-16">
                    {/* Left Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="hidden md:block w-1/4 aspect-[3/4] overflow-hidden"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800"
                            alt="Lobby Stairs"
                            className="w-full h-full object-cover brightness-90"
                        />
                    </motion.div>

                    {/* Center Image Container */}
                    <div className="relative w-full md:w-1/3 aspect-square">
                        <motion.div
                            initial={{ scale: 1.1, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.5 }}
                            className="w-full h-full overflow-hidden shadow-2xl"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1549413216-0498305c6d32?auto=format&fit=crop&q=80&w=1200"
                                alt="Hung-up Sycamore Installation"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        {/* Overlapping Title */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <motion.h2
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="text-white md:text-black-rich text-5xl md:text-8xl font-serif text-center leading-[0.9] tracking-tight mix-blend-difference md:mix-blend-normal z-20"
                            >
                                HOTEL <br /> GUEST AREA
                            </motion.h2>
                        </div>
                    </div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="hidden md:block w-1/4 aspect-[3/4] overflow-hidden"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800"
                            alt="Lobby Detail"
                            className="w-full h-full object-cover brightness-90"
                        />
                    </motion.div>
                </div>

                {/* Footer Info */}
                <div className="mt-16 md:mt-24 w-full max-w-lg text-center flex flex-col items-center gap-8">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-[11px] uppercase tracking-[0.3em] leading-loose text-primary-dark/80"
                    >
                        The powerful tree permeates five stories. Its organic silhouette creates a contrast with the rhythmical geometry of the interior design.
                    </motion.p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-4 border border-primary-dark rounded-full text-[10px] uppercase tracking-[0.4em] font-medium hover:bg-primary-dark hover:text-white transition-all"
                    >
                        Learn More
                    </motion.button>
                </div>
            </div>
        </section>
    );
}
