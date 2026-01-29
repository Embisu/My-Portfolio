'use client';

import { use, useEffect, useState } from 'react';
import { getPostsByCategory, Post } from '../../../lib/storage';

// Since this is a Client Component, we can use the unwrapped Params directly or via logic, 
// but in Next.js 15+ async params might be default. Let's assume Next 14/15 standard behavior with `use`.
export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    // Determine layout type based on slug
    const resolvedParams = use(params);
    const slug = decodeURIComponent(resolvedParams.slug);
    const isFoodCategory = slug.includes('Review');

    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        setPosts(getPostsByCategory(slug));
    }, [slug]);

    return (
        <div className="min-h-screen max-w-7xl mx-auto px-6 py-20">
            <header className="mb-20 text-center">
                <span className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 block">Selected Category</span>
                <h1 className="text-5xl md:text-7xl font-black text-black tracking-tighter mb-6">{slug}</h1>
                <div className="h-1 w-20 bg-black mx-auto rounded-full"></div>
            </header>

            {posts.length === 0 ? (
                <div className="text-center py-20 border border-dashed border-gray-200 rounded-3xl">
                    <p className="text-gray-400">No posts found in this category yet.</p>
                </div>
            ) : isFoodCategory ? (
                // Masonry Gallery Layout for Food
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {posts.map((post) => (
                        <div key={post.id} className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-500 cursor-pointer group border border-gray-100">
                            <div className="aspect-[4/5] bg-gray-200 relative overflow-hidden">
                                {/* Placeholder Gradient for Food Images */}
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-100 group-hover:scale-110 transition duration-700"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm font-medium">Food Image</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-black mb-2 group-hover:text-orange-600 transition">{post.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{post.summary}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                // Article List Layout for Blog/Marketing
                <div className="max-w-3xl mx-auto grid gap-12">
                    {posts.map((post) => (
                        <article key={post.id} className="group cursor-pointer border-b border-gray-100 pb-12 last:border-0">
                            <div className="flex items-center gap-3 text-sm text-gray-400 mb-3">
                                <span className="font-medium text-black">{post.category}</span>
                                <span>•</span>
                                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h2 className="text-3xl font-bold text-black mb-4 group-hover:underline decoration-2 underline-offset-4 decoration-gray-900 transition">{post.title}</h2>
                            <p className="text-gray-500 text-lg leading-relaxed mb-4">{post.summary}</p>
                            <span className="text-black font-semibold text-sm group-hover:translate-x-1 transition inline-flex items-center gap-2">
                                Read Article
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </span>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
