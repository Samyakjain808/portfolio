import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';

const Publications = () => {
    return (
        <section id="publications" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 relative z-10">

                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Featured <span className="text-accentOrange text-glow">Publications</span>
                    </h2>
                    <div className="w-24 h-1 bg-accentOrange rounded-full opacity-80" />
                </div>

                <div className="max-w-4xl">
                    <div className="glass-card flex flex-col md:flex-row gap-6 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                        {/* Subtle top border glow on hover */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accentOrange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        <div className="bg-accentOrange/10 p-4 rounded-xl shrink-0 h-fit self-start hidden md:block">
                            <BookOpen className="w-8 h-8 text-accentOrange" />
                        </div>

                        <div className="flex flex-col flex-grow">
                            <div className="flex justify-between items-start mb-3 gap-4">
                                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-accentOrange transition-colors">
                                    Towards Face Deepfake Detection: A Review with Research Challenges and Future Direction
                                </h3>
                                <a
                                    href="https://link.springer.com/chapter/10.1007/978-981-96-7526-5_35"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/50 hover:text-accentOrange transition-colors shrink-0 bg-white/5 p-2 rounded-lg"
                                    title="View Publication"
                                >
                                    <ExternalLink className="w-5 h-5" />
                                </a>
                            </div>

                            <p className="text-white/70 text-base leading-relaxed mb-6">
                                <span className="text-white font-semibold">Samyak Jain et al.</span> <br className="md:hidden" />
                                <span className="hidden md:inline"> • </span>
                                8th International Conference on Innovative Computing and Communication
                            </p>

                            <div className="flex flex-wrap items-center gap-3 mt-auto">
                                <span className="text-xs font-semibold text-accentOrange/90 bg-accentOrange/10 px-3 py-1.5 rounded border border-accentOrange/20">
                                    Springer
                                </span>
                                <span className="text-xs font-semibold text-white/80 bg-white/5 px-3 py-1.5 rounded border border-white/10">
                                    2025
                                </span>
                                <div className="flex flex-grow justify-end">
                                    <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded border border-emerald-400/20">
                                        Accepted
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Publications;
