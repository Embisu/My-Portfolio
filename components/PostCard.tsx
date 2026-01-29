import { Post } from '../lib/storage';

export default function PostCard({ post }: { post: Post }) {
    return (
        <article className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
                <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{post.category}</span>
                    <h3 className="text-2xl font-bold text-black group-hover:text-gray-600 transition leading-tight">{post.title}</h3>
                </div>
            </div>
            <p className="text-gray-500 leading-relaxed mb-6 flex-grow">
                {post.summary}
            </p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
                <span className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</span>
                <span className="text-sm text-black font-bold group-hover:translate-x-1 transition">
                    Read more →
                </span>
            </div>
        </article>
    );
}
