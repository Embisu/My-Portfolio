'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../lib/storage';

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <motion.div
            className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
            whileHover="hover"
            initial="rest"
        >
            {/* Background Image with Scale Effect */}
            <motion.div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${project.imageUrl})` }}
                variants={{
                    rest: { scale: 1 },
                    hover: { scale: 1.1 }
                }}
                transition={{ duration: 0.5 }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />

            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 text-white">
                <div className="flex justify-between items-start">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider border border-white/20">
                        {project.type}
                    </span>
                    <motion.div
                        variants={{
                            rest: { opacity: 0, x: 10 },
                            hover: { opacity: 1, x: 0 }
                        }}
                    >
                        <ArrowUpRight className="w-8 h-8 text-white" />
                    </motion.div>
                </div>

                <div>
                    <h3 className="text-4xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-200 text-lg line-clamp-2 max-w-md">{project.description}</p>

                    <motion.button
                        variants={{
                            rest: { opacity: 0, y: 20 },
                            hover: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.3 }}
                        className="mt-6 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition"
                    >
                        View Case Study
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}
