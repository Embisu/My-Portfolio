'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Stat } from '../lib/storage';

export default function StatsSection({ stats }: { stats: Stat[] }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-20 border-y border-gray-100 bg-white/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="space-y-2"
                    >
                        <h3 className="text-4xl md:text-5xl font-black text-black tracking-tight">
                            {stat.value}
                        </h3>
                        <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
