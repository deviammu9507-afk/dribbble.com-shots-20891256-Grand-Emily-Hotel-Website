import { motion } from 'framer-motion';

export default function BookingCTA() {
    return (
        <section className="relative py-48 bg-black-rich overflow-hidden" id="booking">
            <div className="absolute inset-0 opacity-10">
                <svg viewBox="0 0 1000 1000" className="w-full h-full text-white">
                    <circle cx="500" cy="500" r="450" fill="none" stroke="currentColor" strokeWidth="0.2" />
                    <circle cx="500" cy="500" r="400" fill="none" stroke="currentColor" strokeWidth="0.1" />
                </svg>
            </div>

            <div className="container relative z-10 px-8 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5 }}
                    className="max-w-4xl"
                >
                    <h3 className="text-[10px] uppercase tracking-[0.5em] text-white/40 mb-12 font-medium tracking-widest">Reservations</h3>
                    <h2 className="text-6xl md:text-9xl font-serif text-white mb-16 leading-tight tracking-tighter">
                        DISCOVER <br />
                        <span className="italic font-light">GRAND EMILY</span>
                    </h2>

                    <div className="flex flex-col md:flex-row gap-8 justify-center">
                        <button className="px-16 py-6 bg-white text-black-rich text-[11px] uppercase tracking-[0.4em] font-bold hover:bg-white/90 transition-all rounded-sm">
                            Book Your Stay
                        </button>
                        <button className="px-16 py-6 border border-white/20 text-white text-[11px] uppercase tracking-[0.4em] font-bold hover:bg-white/10 transition-all rounded-sm">
                            Contact Us
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
