'use client';

import { Suspense } from 'react';
import FoodRanking from '../../components/FoodRanking'; // Adjust path
import { getFoodLeaderboard, getFoodReviews } from '../actions';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FoodTripPage() {
    const [leaderboard, setLeaderboard] = useState<any[]>([]);
    const [allReviews, setAllReviews] = useState<any[]>([]);

    useEffect(() => {
        getFoodLeaderboard().then(setLeaderboard);
        getFoodReviews().then(setAllReviews);
    }, []);

    return (
        <main className="min-h-screen bg-white">
            <div className="container mx-auto px-6 py-20">
                <header className="mb-20 text-center">
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">
                        Food Trip
                    </h1>
                    <p className="text-xl text-gray-400 font-medium font-mono uppercase tracking-widest">
                        Hue - Da Nang - Sai Gon
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-10 mb-20">
                    <FoodRanking title="HUYỀN THOẠI" reviews={leaderboard} />
                    {/* Add more rankings if needed */}
                </div>

                <div className="space-y-12">
                    <h2 className="text-3xl font-black border-b border-gray-100 pb-4">All Reviews</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allReviews.map((review: any) => (
                            <motion.div
                                key={review.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="group cursor-pointer"
                            >
                                <div className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden mb-4 relative">
                                    <img src={review.images?.[0]} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy" />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-black">
                                        {review.rating.toFixed(1)}
                                    </div>
                                </div>
                                <h3 className="font-bold text-xl">{review.shopName}</h3>
                                <p className="text-gray-500 text-sm">{review.dishType} • {review.address}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
