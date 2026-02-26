import React from 'react';
import { Terminal, Layout, Server, BrainCircuit } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            icon: <Terminal className="w-5 h-5 text-accentOrange" />,
            skills: ["C++", "JavaScript (ES6+)", "TypeScript", "Python", "SQL"]
        },
        {
            title: "Frontend",
            icon: <Layout className="w-5 h-5 text-accentOrange" />,
            skills: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Redux"]
        },
        {
            title: "Backend & DB",
            icon: <Server className="w-5 h-5 text-accentOrange" />,
            skills: ["FastAPI", "Flask", "SQLite", "MongoDB", "Supabase", "Convex", "Clerk"]
        },
        {
            title: "AI / ML & Tools",
            icon: <BrainCircuit className="w-5 h-5 text-accentOrange" />,
            skills: ["Agentic AI", "LangChain", "PyTorch", "HuggingFace", "Docker", "Pytest", "LLMs", "BERT"]
        }
    ];

    return (
        <section id="skills" className="py-24 relative">
            <div className="container mx-auto px-6 md:px-12 relative z-10">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Technical <span className="text-accentOrange text-glow">Arsenal</span>
                    </h2>
                    <div className="w-24 h-1 bg-accentOrange mx-auto rounded-full opacity-80" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, idx) => (
                        <div key={idx} className="glass-card hover:-translate-y-2 group">
                            <div className="flex items-center space-x-3 mb-6 bg-white/5 p-3 rounded-xl border border-white/10 w-fit">
                                {category.icon}
                                <h3 className="text-lg font-semibold text-white/90">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIdx) => (
                                    <span
                                        key={skillIdx}
                                        className="px-3 py-1.5 text-sm font-medium text-white/70 bg-white/5 border border-white/10 rounded-full hover:bg-accentOrange/20 hover:text-accentOrange hover:border-accentOrange/50 transition-all cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Skills;
