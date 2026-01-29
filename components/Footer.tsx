'use client';

import { useEffect, useState } from 'react';
import { getConfig, GlobalConfig } from '../lib/storage';

export default function Footer() {
    const [config, setConfig] = useState<GlobalConfig | null>(null);

    useEffect(() => {
        setConfig(getConfig());
    }, []);

    if (!config) return null;

    return (
        <footer className="bg-white border-t border-gray-100 py-20 mt-20">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h4 className="text-2xl font-black tracking-tighter text-black mb-2">
                        {config.siteTitle}
                    </h4>
                    <p className="text-gray-500 text-sm max-w-xs">{config.footerText}</p>
                </div>

                <div className="flex gap-8">
                    {/* Render existing social links dynamically later if needed, for now hardcode generic labels or map keys */}
                    <a href={config.socials.linkedin || '#'} className="text-gray-400 hover:text-black transition text-sm font-medium">LinkedIn</a>
                    <a href={config.socials.twitter || '#'} className="text-gray-400 hover:text-black transition text-sm font-medium">Twitter</a>
                    <a href={`mailto:${config.socials.email}`} className="text-gray-400 hover:text-black transition text-sm font-medium">Email</a>
                </div>

                <div className="text-gray-400 text-xs font-medium">
                    © {new Date().getFullYear()} {config.siteTitle}
                </div>
            </div>
        </footer>
    );
}
