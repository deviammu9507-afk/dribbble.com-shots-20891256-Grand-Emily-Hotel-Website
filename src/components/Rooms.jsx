import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedSection from './AnimatedSection';

gsap.registerPlugin(ScrollTrigger);

const ROOMS = [
    {
        title: "Signature Ocean Sky Suite",
        price: "Private Terrace • Infinity Bath",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1920",
        description: "Experience the pinnacle of coastal living with 270-degree floor-to-ceiling panoramic views of the Pacific horizon."
    },
    {
        title: "The Emily Royal Penthouse",
        price: "Private Pool • Personal Butler",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4df85b?auto=format&fit=crop&q=80&w=1920",
        description: "An expansive sanctuary occupying the entire top floor, featuring a private climate-controlled pool and dedicated concierge staff."
    }
];

export default function Rooms() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} id="rooms" className="py-32 bg-charcoal text-beige overflow-hidden">
            <div className="container px-6 md:px-12">
                <AnimatedSection className="text-center mb-28">
                    <p className="text-[10px] uppercase tracking-[0.5em] text-gold mb-6 font-medium">Accommodations</p>
                    <h2 className="text-5xl md:text-8xl font-serif mb-10 leading-none">Stay in <span className="italic font-light">Sublime</span> Comfort</h2>
                    <div className="w-32 h-[1px] bg-gold/30 mx-auto" />
                </AnimatedSection>

                <div className="space-y-48">
                    {ROOMS.map((room, index) => (
                        <div key={index} className={`flex flex-col lg:flex-row gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                            <div className="w-full lg:w-3/5 h-[600px] overflow-hidden relative group rounded-sm shadow-3xl">
                                <div className="room-image-parallax absolute inset-0 w-full h-[140%] -top-[20%] bg-cover bg-center brightness-90 transition-all duration-1000 group-hover:brightness-100"
                                    style={{ backgroundImage: `url(${room.image})` }} />
                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                            </div>

                            <AnimatedSection delay={0.2} className="w-full lg:w-2/5 text-center lg:text-left">
                                <h3 className="text-4xl font-serif mb-6 leading-tight">{room.title}</h3>
                                <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
                                    <div className="w-8 h-[1px] bg-gold" />
                                    <p className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium">{room.price}</p>
                                </div>
                                <p className="text-beige/60 text-lg leading-relaxed mb-12 font-light max-w-md mx-auto lg:mx-0">{room.description}</p>
                                <button className="group relative overflow-hidden border border-white/10 px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500 hover:border-white">
                                    <span className="relative z-10 transition-colors duration-500 group-hover:text-charcoal">Details</span>
                                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                </button>
                            </AnimatedSection>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
