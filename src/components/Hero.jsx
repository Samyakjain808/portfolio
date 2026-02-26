import React from 'react';
import { Mail, Quote, Code2, Database, Sparkles } from 'lucide-react';
import ImageSequenceCanvas from './ImageSequenceCanvas';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accentOrange/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Column - Content */}
                <div className="flex flex-col space-y-6">
                    <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full py-1.5 px-4 w-fit">
                        <span className="w-2 h-2 rounded-full bg-accentOrange animate-pulse" />
                        <span className="text-sm font-medium text-white/80">Available for new opportunities</span>
                    </div>

                    <h2 className="text-xl md:text-2xl font-light text-white/90">
                        Hey, I am <span className="text-accentOrange font-semibold text-glow">Samyak</span>.
                    </h2>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
                        Full-Stack <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Developer</span>
                    </h1>

                    <p className="text-lg text-white/70 max-w-xl leading-relaxed">
                        Motivated Computer Science Engineering student (2026 Batch) with a strong foundation in Full-Stack Development and AI integration.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-4">
                        <button
                            onClick={() => document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })}
                            className="bg-accentOrange hover:bg-accentOrange/90 text-white px-8 py-3.5 rounded-full font-bold shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:shadow-[0_0_30px_rgba(255,107,0,0.5)] transition-all active:scale-95"
                        >
                            Hire me
                        </button>
                        <a
                            href="mailto:jainsamyak5678@gmail.com"
                            className="glass p-3.5 rounded-full hover:bg-white/10 transition-colors group"
                        >
                            <Mail className="w-6 h-6 text-white group-hover:text-accentOrange transition-colors" />
                        </a>
                    </div>

                    {/* Floating Quote Card */}
                    <div className="mt-8 glass-card max-w-md animate-float flex items-start space-x-4 border-l-4 border-l-accentOrange">
                        <Quote className="w-8 h-8 text-accentOrange/50 shrink-0" />
                        <p className="text-sm text-white/80 italic font-medium leading-relaxed">
                            "Independently owned end-to-end project development. Track record of solving 700+ DSA problems."
                        </p>
                    </div>
                </div>

                {/* Right Column - Visual Area */}
                <div className="relative w-full h-full min-h-[600px] lg:min-h-[700px] overflow-visible pointer-events-none">

                    {/* 1. Background Rings */}
                    <div className="absolute inset-0 flex items-center justify-center z-0">
                        <div className="orbit-ring w-[300px] h-[300px] md:w-[450px] md:h-[450px]"></div>
                        <div className="orbit-ring w-[200px] h-[200px] md:w-[300px] md:h-[300px] border-white/10"></div>
                        <div className="orbit-ring w-[100px] h-[100px] md:w-[150px] md:h-[150px] border-white/5"></div>
                    </div>

                    {/* Massive Invisible Wrapper: Forces the transparent character to look huge */}
                    <div className="absolute bottom-[-15%] right-[-20%] w-[150%] min-w-[900px] h-[150%] min-h-[900px] z-20 pointer-events-none flex items-end justify-center overflow-visible">
                        <video
                            src="/assets/33b2a7e4790447dca9161d6587104f24.webm"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-contain object-bottom pointer-events-auto"
                            style={{ filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.5))' }}
                        />
                    </div>

                    {/* 3. The Orbiting Icons - FORCED VIA INLINE STYLES */}
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" style={{ position: 'absolute', top: '15%', left: '15%', width: '4rem', height: '4rem', zIndex: 30, transform: 'rotate(-12deg)', filter: 'drop-shadow(0 20px 13px rgba(0,0,0,0.3))' }} className="pointer-events-auto" />

                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" style={{ position: 'absolute', top: '5%', right: '25%', width: '4rem', height: '4rem', zIndex: 30, transform: 'rotate(12deg)', filter: 'drop-shadow(0 20px 13px rgba(0,0,0,0.3))' }} className="pointer-events-auto" />

                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5" style={{ position: 'absolute', top: '40%', left: '5%', width: '4rem', height: '4rem', zIndex: 30, transform: 'rotate(-6deg)', filter: 'drop-shadow(0 20px 13px rgba(0,0,0,0.3))' }} className="pointer-events-auto" />

                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" alt="CSS3" style={{ position: 'absolute', bottom: '20%', left: '5%', width: '4rem', height: '4rem', zIndex: 30, transform: 'rotate(12deg)', filter: 'drop-shadow(0 20px 13px rgba(0,0,0,0.3))' }} className="pointer-events-auto" />

                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg" alt="JavaScript" style={{ position: 'absolute', bottom: '35%', right: '5%', width: '4rem', height: '4rem', zIndex: 30, transform: 'rotate(6deg)', filter: 'drop-shadow(0 20px 13px rgba(0,0,0,0.3))' }} className="pointer-events-auto" />

                </div>

            </div>
        </section>
    );
};

export default Hero;
