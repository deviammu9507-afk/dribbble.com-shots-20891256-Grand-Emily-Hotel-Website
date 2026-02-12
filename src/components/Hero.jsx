import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black-rich">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000"
                    alt="Grand Emily Hotel Interior"
                    className="h-full w-full object-cover brightness-[0.5]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black-rich/20 via-transparent to-black-rich/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-6xl">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="text-white text-6xl md:text-8xl lg:text-[10rem] font-serif tracking-tight leading-none"
                >
                    GRAND EMILY HOTEL
                </motion.h1>
            </div>

            {/* Booking Bar Wrapper */}
            <div className="absolute bottom-16 md:bottom-24 left-0 w-full px-8 md:px-16 z-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="flex flex-wrap md:flex-nowrap items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-sm overflow-hidden">
                        <div className="flex-1 min-w-[150px] p-6 border-b md:border-b-0 md:border-r border-white/10 group cursor-pointer hover:bg-white/5 transition-colors">
                            <span className="block text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2">Dates</span>
                            <div className="flex items-center justify-between">
                                <span className="text-white text-xs font-light tracking-widest">Select dates</span>
                                <span className="text-white/30 text-[10px]">▼</span>
                            </div>
                        </div>

                        <div className="flex-1 min-w-[150px] p-6 border-b md:border-b-0 md:border-r border-white/10 group cursor-pointer hover:bg-white/5 transition-colors">
                            <span className="block text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2">Rooms</span>
                            <div className="flex items-center justify-between">
                                <span className="text-white text-xs font-light tracking-widest">2 Rooms</span>
                                <span className="text-white/30 text-[10px]">▼</span>
                            </div>
                        </div>

                        <div className="flex-1 min-w-[150px] p-6 border-b md:border-b-0 md:border-r border-white/10 group cursor-pointer hover:bg-white/5 transition-colors">
                            <span className="block text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2">Adults / Children</span>
                            <div className="flex items-center justify-between">
                                <span className="text-white text-xs font-light tracking-widest">2 / 1</span>
                                <span className="text-white/30 text-[10px]">▼</span>
                            </div>
                        </div>

                        <button className="w-full md:w-auto px-12 py-6 bg-white/10 hover:bg-white text-white hover:text-black-rich text-[11px] uppercase tracking-[0.4em] font-medium transition-all group">
                            <span className="flex items-center justify-center gap-4">
                                Let's Go
                                <span className="text-xl transition-transform group-hover:translate-x-2">→</span>
                            </span>
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Description Text at bottom */}
            <div className="absolute bottom-4 left-0 w-full px-8 md:px-16 hidden md:block">
                <p className="text-white/40 text-[9px] md:text-[10px] leading-relaxed max-w-3xl mx-auto text-center font-light tracking-wider uppercase">
                    Grand Emily Hotel is part of the new Emily Resort in Vynnyky town near Lviv. The large-scale installation with the hung-up sycamore in the hotel atrium is the iconic image of the whole complex. Hotel guests can lie on a round leather pouf in the hall and get a unique emotional experience of contemplating the tree from under its roots.
                </p>
            </div>
        </section>
    );
}
