'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Project } from '../lib/storage';
import { ArrowUpRight } from 'lucide-react';

export default function PortfolioScroll({ projects }: { projects: Project[] }) {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <div ref={containerRef} className="w-full overflow-x-auto pb-12 hide-scrollbar cursor-grab active:cursor-grabbing">
            <div className="flex gap-8 px-6 md:px-0 w-max">
                {projects.map((project, i) => (
                    <motion.div
                        key={project.id}
                        className="relative w-[85vw] md:w-[600px] aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shrink-0 group"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        whileHover={{ scale: 0.98 }}
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: `url(${project.imageUrl || 'https://via.placeholder.com/800'})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                        {/* Content */}
                        <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-xs font-bold uppercase tracking-widest text-white/60 mb-2 block border-l-2 border-white/60 pl-3">
                                    {project.type}
                                </span>
                                <div className="flex justify-between items-end">
                                    <h3 className="text-3xl md:text-5xl font-black">{project.title}</h3>
                                    <button className="bg-white text-black w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <ArrowUpRight />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
