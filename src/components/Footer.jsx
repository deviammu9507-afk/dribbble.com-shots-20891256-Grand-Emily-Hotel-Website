const QUICK_LINKS = ['Rooms & Suites', 'Dining', 'Spa & Wellness', 'Events', 'Special Offers'];
const EXPLORE_LINKS = ['About Us', 'Careers', 'Press', 'Blog', 'Gift Cards'];

export default function Footer() {
    return (
        <footer className="bg-[#0a0a0a] text-beige/60 py-20 border-t border-white/5" id="contact">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">

                    {/* Brand Column */}
                    <div className="col-span-1 lg:col-span-1">
                        <div className="font-serif text-3xl text-beige mb-3">Grand Emily</div>
                        <div className="text-[9px] uppercase tracking-[0.4em] text-gold mb-8 font-medium">Hotel & Residences</div>
                        <p className="text-sm font-light leading-relaxed mb-10 max-w-xs text-beige/50">
                            A sanctuary of refined living, where every detail is an
                            expression of timeless excellence and modern artistry.
                        </p>
                        <div className="flex gap-8">
                            {['Instagram', 'LinkedIn', 'Journal'].map((social) => (
                                <a key={social} href="#" className="text-[10px] uppercase tracking-[0.2em] font-medium hover:text-gold transition-colors duration-300">{social}</a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white text-sm uppercase tracking-widest mb-8">Quick Links</h4>
                        <ul className="space-y-4">
                            {QUICK_LINKS.map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm hover:text-gold transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="text-white text-sm uppercase tracking-widest mb-8">Explore</h4>
                        <ul className="space-y-4">
                            {EXPLORE_LINKS.map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm hover:text-gold transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white text-sm uppercase tracking-widest mb-8">Contact</h4>
                        <div className="space-y-4 text-sm font-light">
                            <p>42 Grand Boulevard<br />New York, NY 10001</p>
                            <p>+1 (212) 555-0199</p>
                            <a href="mailto:reservations@grandemily.com" className="block hover:text-gold transition-colors">
                                reservations@grandemily.com
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-wide">
                    <p>© 2026 The Grand Emily Hotel. All rights reserved.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-gold transition-colors">accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
