import React from 'react';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';

const Projects = () => {
    const projectsData = [
        {
            title: "Autonomous Skill Gap Agent",
            tech: ["Python", "Agentic AI", "LLMs", "Pydantic"],
            description: "Engineered a modular Python architecture using Agentic AI to automate resume analysis against job descriptions with 95% accuracy. Built a decision pipeline reducing manual career mapping effort by 70%.",
            github: "https://github.com/Samyakjain808/autonomous-skill-gap-agent"
        },
        {
            title: "Medverse AI",
            tech: ["React", "Vite", "Tailwind CSS", "FastAPI"],
            description: "Full-Stack Medical Intelligence System. Architected server-side logic managing REST endpoints with <200ms latency. Processed datasets of 5,800+ medical images and achieved a 93% model interpretability score.",
            github: "https://github.com/Samyakjain808/MEDVERSE-AI"
        },
        {
            title: "Skelix - AI Toolbox",
            tech: ["React", "Flask", "Supabase", "OAuth"],
            description: "Built a multi-tool workspace delivering productivity features. Streamlined backend communication via REST-based APIs to orchestrate data retrieval from Supabase, handling 50+ concurrent sessions.",
            github: "https://github.com/Samyakjain808/skai",
            demo: "https://skai-nine.vercel.app/"
        },
        {
            title: "Apache Jira → JSONL Pipeline",
            tech: ["Python", "SQLite", "Docker", "Pytest", "CI/CD"],
            description: "Built a production-grade, fault-tolerant data pipeline extracting Apache Jira projects into an LLM-ready JSONL corpus. Features SQLite checkpointing, smart retries with exponential backoff, JSON schema validation, and GitHub Actions.",
            github: "https://github.com/Samyakjain808/web-scraping-tutor-assignment-apache-jira-llm-corpus"
        },
        {
            title: "Interviue – Remote Interview Platform",
            tech: ["Next.js", "TypeScript", "Convex", "Clerk", "Stream"],
            description: "A modern full-stack web application designed for seamless remote interviews. Features real-time high-quality video calling, low-latency screen sharing, and secure session recording with Clerk authentication and a serverless Convex backend.",
            github: "https://github.com/Samyakjain808/interviue",
            demo: "https://interviue-rc4g-pqtk2cmkc-samyakjains-projects-b2e8a41f.vercel.app"
        }
    ];

    return (
        <section id="projects" className="py-24 relative overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accentOrange/10 blur-[150px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 relative z-10">

                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Featured <span className="text-accentOrange text-glow">Work</span>
                    </h2>
                    <div className="w-24 h-1 bg-accentOrange rounded-full opacity-80" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project, idx) => (
                        <div key={idx} className="glass-card flex flex-col h-full group hover:-translate-y-2 relative overflow-hidden">

                            {/* Subtle top border glow on hover */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accentOrange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="flex justify-between items-start mb-6">
                                <div className="bg-accentOrange/10 p-3 rounded-xl">
                                    <FolderGit2 className="w-8 h-8 text-accentOrange" />
                                </div>
                                <div className="flex space-x-3 text-white/50">
                                    {project.github && (
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="View Source">
                                            <Github className="w-5 h-5" />
                                        </a>
                                    )}
                                    {project.demo ? (
                                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="hover:text-accentOrange transition-colors" title="Live Demo">
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    ) : (
                                        <button className="hover:text-accentOrange cursor-not-allowed transition-colors" title="Live Demo Not Available">
                                            <ExternalLink className="w-5 h-5" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-accentOrange transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-white/70 text-sm leading-relaxed mb-6 flex-grow">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tech.map((techItem, techIdx) => (
                                    <span
                                        key={techIdx}
                                        className="text-xs font-semibold text-accentOrange/90 bg-accentOrange/10 px-2.5 py-1 rounded border border-accentOrange/20"
                                    >
                                        {techItem}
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

export default Projects;
