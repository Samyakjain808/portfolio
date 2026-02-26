import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';

const Navbar = () => {
    const [navBackground, setNavBackground] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 50) {
                setNavBackground(true);
            } else {
                setNavBackground(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${navBackground ? 'bg-darkBrown-950/80 backdrop-blur-md border-b border-white/10 shadow-lg py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">

                {/* Logo */}
                <div className="text-2xl font-bold tracking-tighter text-white cursor-pointer" onClick={() => scrollToSection('home')}>
                    samyak<span className="text-accentOrange">.</span>
                </div>

                {/* Links (Desktop) */}
                <div className="hidden md:flex items-center space-x-8">
                    {['home', 'skills', 'projects', 'connect'].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item)}
                            className="text-white/70 hover:text-white hover:text-glow capitalize transition-colors text-sm font-medium tracking-wide"
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* CTA Button */}
                <a
                    href="/assets/resume.pdf"
                    download="Samyak_Jain_Resume.pdf"
                    className="glass px-5 py-2.5 rounded-full flex items-center gap-2 text-sm font-semibold hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 group"
                >
                    <Download className="w-4 h-4 text-accentOrange group-hover:animate-bounce" />
                    <span>Download Resume</span>
                </a>

            </div>
        </nav>
    );
};

export default Navbar;
