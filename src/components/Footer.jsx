export default function Footer() {
    return (
        <footer className="bg-black-rich text-white py-20 px-8 md:px-16" id="contact">
            <div className="container-fluid max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 border-b border-white/10 pb-20">
                    <div>
                        <h2 className="text-4xl font-serif tracking-[0.2em] mb-4">Emily Hotel</h2>
                        <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">Luxury Resort & Spa</p>
                    </div>

                    <div className="flex flex-wrap gap-12 md:gap-24">
                        <div className="flex flex-col gap-4">
                            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 mb-2">Explore</span>
                            {['The Hotel', 'Rooms', 'Dining', 'Spa'].map(link => (
                                <a key={link} href="#" className="text-xs uppercase tracking-[0.2em] hover:text-primary-light transition-colors">{link}</a>
                            ))}
                        </div>

                        <div className="flex flex-col gap-4">
                            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 mb-2">Connect</span>
                            {['Instagram', 'Facebook', 'LinkedIn'].map(link => (
                                <a key={link} href="#" className="text-xs uppercase tracking-[0.2em] hover:text-primary-light transition-colors">{link}</a>
                            ))}
                        </div>

                        <div className="flex flex-col gap-4">
                            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 mb-2">Support</span>
                            {['Privacy', 'Contact', 'Press'].map(link => (
                                <a key={link} href="#" className="text-xs uppercase tracking-[0.2em] hover:text-primary-light transition-colors">{link}</a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-10 text-[9px] uppercase tracking-[0.4em] text-white/30 gap-8">
                    <p>© 2026 Grand Emily Hotel. Designed for excellence.</p>
                    <p>42 Grand Blvd, Vynnyky, Lviv</p>
                </div>
            </div>
        </footer>
    );
}
