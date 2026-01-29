'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import PostCard from '../components/PostCard';
import StatsSection from '../components/StatsSection';
import PortfolioScroll from '../components/PortfolioScroll';
import FoodRanking from '../components/FoodRanking';
import Footer from '../components/Footer';
import {
  getPosts, getConfig, getStats, getProjects, getFoodReviews, initializeData,
  Post, GlobalConfig, Project, Stat, FoodReview
} from '../lib/storage';

export default function Home() {
  const [config, setConfig] = useState<GlobalConfig | null>(null);
  const [stats, setStats] = useState<Stat[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [foodReviews, setFoodReviews] = useState<FoodReview[]>([]);

  useEffect(() => {
    initializeData();
    setConfig(getConfig());
    setStats(getStats());
    setProjects(getProjects());
    setPosts(getPosts());
    setFoodReviews(getFoodReviews());
  }, []);

  if (!config) return null;

  const bunBoReviews = foodReviews.filter(r => r.dishType === 'Bun Bo');
  const comHenReviews = foodReviews.filter(r => r.dishType === 'Com Hen');

  return (
    <div className="min-h-screen bg-white">

      {/* --- HERO SECTION --- */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col items-start gap-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-8xl md:text-[10rem] font-black tracking-tighter text-black leading-[0.85] uppercase">
            {config.heroTitle.split('|')[0] || 'MARKETING'} <br />
            <span className="text-gray-200">{config.heroTitle.split('|')[1] || 'LEADER'}</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-2 bg-black"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-2xl md:text-3xl text-gray-500 font-light leading-relaxed">
            {config.heroSlogan}
          </p>
        </motion.div>
      </section>

      {/* --- IMPACT STATS --- */}
      <StatsSection stats={stats} />

      {/* --- PORTFOLIO (Horizontal Scroll) --- */}
      <section id="portfolio" className="py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
          <h2 className="text-5xl font-black tracking-tight flex items-center gap-4">
            Selected Work <span className="text-sm font-bold bg-black text-white px-3 py-1 rounded-full align-middle transform -translate-y-2">{projects.length}</span>
          </h2>
          <p className="hidden md:block text-gray-400 font-medium">Drag to explore →</p>
        </div>
        <PortfolioScroll projects={projects} />
      </section>

      {/* --- FOOD RANKING (The "FoodTrip" System) --- */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="text-sm font-black text-yellow-500 tracking-widest uppercase mb-2 block">The FoodTrip Algorithm</span>
            <h2 className="text-5xl md:text-6xl font-black text-black">Culinary Rankings</h2>
            <p className="mt-4 text-gray-500 max-w-lg mx-auto">
              Curated lists of the best local spots, ranked by taste, authenticity, and vibe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <FoodRanking title="Best Bún Bò Huế" reviews={bunBoReviews} />
            <FoodRanking title="Top Cơm Hến" reviews={comHenReviews} />
          </div>
        </div>
      </section>

      {/* --- LATEST INSIGHTS --- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <h3 className="text-4xl font-black text-black">Latest Insights</h3>
          <a href="/category/General Marketing" className="text-lg font-bold border-b-2 border-black pb-1 hover:opacity-50 transition">Read all posts</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <Footer />

    </div>
  );
}
