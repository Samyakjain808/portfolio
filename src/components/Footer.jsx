import React from 'react';
import { Github, Mail, Link as LinkIcon } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="connect" className="py-8 border-t border-white/10 bg-darkBrown-950/50 backdrop-blur-md">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">

                <p className="text-white/60 text-sm font-medium">
                    Built by <span className="text-accentOrange font-semibold text-glow">Samyak Jain</span>
                </p>

                <div className="flex items-center space-x-6">
                    <a
                        href="https://github.com/Samyakjain808"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/50 hover:text-white transition-colors group"
                        title="GitHub Profile"
                    >
                        <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>

                    {/* Using a generic Link icon for LeetCode since Lucide doesn't have a specific one */}
                    <a
                        href="https://leetcode.com/u/jainsamyak567/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/50 hover:text-[#FFA116] transition-colors group flex items-center gap-1"
                        title="LeetCode Profile"
                    >
                        <LinkIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>

                    <a
                        href="mailto:jainsamyak5678@gmail.com"
                        className="text-white/50 hover:text-accentOrange transition-colors group"
                    >
                        <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
