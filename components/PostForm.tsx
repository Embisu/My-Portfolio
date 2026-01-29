'use client';

import { useState } from 'react';
import { createPost, getCategories } from '../app/actions';
import RichEditor from './RichEditor';
import { slugify } from '../lib/utils'; // I might need to create this or just inline it
import { useEffect } from 'react';

export default function PostForm() {
    const [categories, setCategories] = useState<any[]>([]);
    const [title, setTitle] = useState('');
    const [summary, setSummary] = useState('');
    const [content, setContent] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        getCategories().then(cats => {
            setCategories(cats);
            if (cats.length > 0) setCategoryId(cats[0].id);
        });
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !summary || !content || !categoryId) return;

        try {
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
            await createPost({
                title,
                slug: `${slug}-${Date.now()}`, // Ensure uniqueness
                summary,
                content,
                categoryId
            });
            setTitle('');
            setSummary('');
            setContent('');
            setStatus('success');
            setTimeout(() => setStatus('idle'), 3000);
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900/50 p-6 rounded-xl border border-gray-800">
            <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium text-gray-300">Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                    placeholder="Enter post title"
                    required
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="category" className="text-sm font-medium text-gray-300">Category</label>
                <select
                    id="category"
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition appearance-none"
                    required
                >
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            <div className="space-y-2">
                <label htmlFor="summary" className="text-sm font-medium text-gray-300">Summary</label>
                <textarea
                    id="summary"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition h-24 resize-none"
                    placeholder="Short summary for the card..."
                    required
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="content" className="text-sm font-medium text-gray-300">Content</label>
                <RichEditor content={content} onChange={setContent} />
            </div>

            <div className="flex items-center justify-between">
                <button
                    type="submit"
                    className="bg-zinc-100 text-black px-6 py-2 rounded-lg font-medium hover:bg-white transition disabled:opacity-50"
                    disabled={status === 'success'}
                >
                    {status === 'success' ? 'Saved!' : 'Publish Post'}
                </button>
                {status === 'success' && <span className="text-green-400 text-sm">Post saved successfully!</span>}
            </div>
        </form>
    );
}
