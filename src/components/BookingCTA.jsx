import AnimatedSection from './AnimatedSection';

export default function BookingCTA() {
    return (
        <section className="relative py-48 bg-charcoal overflow-hidden" id="booking">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1920"
                    alt="Grand Emily at night"
                    className="w-full h-full object-cover brightness-[0.2]"
                />
            </div>

            <div className="container relative z-10 px-6 md:px-12">
                <AnimatedSection className="flex flex-col items-center text-center">
                    <p className="text-[10px] uppercase tracking-[0.5em] text-gold mb-10 font-semibold">Reservations</p>
                    <h2 className="font-serif text-6xl md:text-9xl text-beige mb-12 leading-tight">
                        Begin Your <br /> <span className="italic font-light text-white">Odyssey</span>
                    </h2>

                    <div className="w-32 h-[1px] bg-gold/40 mb-16" />

                    <p className="max-w-xl text-xl text-beige/60 font-light mb-16 leading-relaxed">
                        Allow us to curate an experience that transcends the ordinary.
                        Your journey into unparalleled refinement begins here.
                    </p>

                    <div className="flex flex-col md:flex-row gap-8">
                        <button className="bg-beige text-charcoal px-14 py-6 text-[11px] uppercase tracking-[0.3em] font-bold hover:bg-white hover:scale-105 transition-all duration-500 shadow-3xl">
                            Reserve Your Stay
                        </button>
                        <button className="bg-transparent border border-white/10 text-beige px-14 py-6 text-[11px] uppercase tracking-[0.3em] font-bold hover:bg-white/5 hover:border-white transition-all duration-500">
                            Contact Concierge
                        </button>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
