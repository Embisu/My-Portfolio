'use client';

import { motion } from 'framer-motion';
import { Trophy, MapPin, Star } from 'lucide-react';

interface FoodReview {
    id: string;
    shopName: string;
    rating: number;
    address: string;
    reviewDetail: string; // Updated from 'review' to 'reviewDetail'
    [key: string]: any;
}

interface FoodRankingProps {
    title: string;
    reviews: FoodReview[];
}

export default function FoodRanking({ title, reviews }: FoodRankingProps) {
    // Sort by rating desc and take top 3
    const topReviews = [...reviews].sort((a, b) => b.rating - a.rating).slice(0, 3);

    return (
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h3 className="text-3xl font-black mb-8 flex items-center gap-3">
                <span className="bg-yellow-400 text-black px-3 py-1 text-lg rounded-lg transform -rotate-3">TOP 3</span>
                {title}
            </h3>

            <div className="space-y-8">
                {topReviews.map((review, index) => (
                    <motion.div
                        key={review.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group"
                    >
                        <div className="flex items-center gap-4 mb-2">
                            <div className={`
                                w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm
                                ${index === 0 ? 'bg-yellow-400 text-black' : 'bg-gray-100 text-gray-500'}
                             `}>
                                {index === 0 ? <Trophy size={14} /> : `#${index + 1}`}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-lg leading-none">{review.shopName}</h4>
                                <span className="text-xs text-gray-400 font-medium flex items-center gap-1 mt-1">
                                    <MapPin size={10} /> {review.address}
                                </span>
                            </div>
                            <div className="text-right">
                                <span className="block font-black text-2xl text-black">{review.rating}</span>
                            </div>
                        </div>

                        {/* Animated Bar */}
                        <div className="h-4 bg-gray-100 rounded-full overflow-hidden relative">
                            <motion.div
                                className={`h-full absolute left-0 top-0 rounded-full ${index === 0 ? 'bg-black' : 'bg-gray-400'}`}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${review.rating * 10}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                            />
                        </div>

                        {/* Review Snippet */}
                        <p className="mt-3 text-sm text-gray-500 italic line-clamp-1 group-hover:line-clamp-none transition-all">
                            "{review.reviewDetail}"
                        </p>

                    </motion.div>
                ))}
            </div>

            {reviews.length === 0 && (
                <div className="text-center text-gray-400 py-10 italic">
                    No reviews yet. Check back later!
                </div>
            )}
        </div>
    );
}
