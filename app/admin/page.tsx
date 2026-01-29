'use client';

import { useEffect, useState } from 'react';
import PostForm from '../../components/PostForm';
import Sidebar from '../../components/admin/Sidebar';
import {
    getSiteConfig, updateSiteConfig,
    getProjects, createProject, updateProject as updateProjectAction, deleteProject,
    getFoodReviews, createFoodReview, updateFoodReview as updateFoodAction, deleteFoodReview
} from '../actions';
import { Trash2, Plus, Save, Loader2 } from 'lucide-react';

export default function AdminPage() {
    const [passcode, setPasscode] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(false);

    // Data State
    const [config, setConfig] = useState<any>(null);
    const [projects, setProjects] = useState<any[]>([]);
    const [foodReviews, setFoodReviews] = useState<any[]>([]);

    const fetchData = async () => {
        setLoading(true);
        const [c, p, f] = await Promise.all([
            getSiteConfig(),
            getProjects(),
            getFoodReviews()
        ]);

        // Initialize default config if null
        setConfig(c || {
            heroTitle: 'Welcome',
            slogan: 'We create amazing things',
            aboutMe: '',
            footerText: '© 2024 Agency',
            socialLinks: { email: '' },
            stats: []
        });

        setProjects(p);
        setFoodReviews(f);
        setLoading(false);
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchData();
        }
    }, [isAuthenticated]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (passcode === '1234') setIsAuthenticated(true);
        else alert('Incorrect Passcode');
    };

    // --- SAVERS ---
    const handleSaveConfig = async () => {
        if (config) {
            await updateSiteConfig(config);
            alert('Settings Saved');
        }
    };

    // --- PROJECT HANDLERS ---
    const handleAddProject = async () => {
        const newProject = {
            title: 'New Project',
            role: 'Design',
            solution: '',
            result: '',
            technologies: [],
            images: [''],
            featured: false
        };
        await createProject(newProject);
        fetchData();
    };

    const handleUpdateProject = async (project: any) => {
        await updateProjectAction(project.id, project);
        alert('Project Saved');
    };

    const handleDeleteProject = async (id: string) => {
        if (confirm('Delete this project?')) {
            await deleteProject(id);
            fetchData();
        }
    };

    const updateProjectState = (id: string, field: string, value: any) => {
        setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
    };

    // --- FOOD REVIEW HANDLERS ---
    const handleAddFood = async () => {
        const newReview = {
            shopName: 'New Shop',
            dishType: 'Bun Bo',
            address: '',
            rating: 8.0,
            reviewDetail: '',
            images: [''],
            visitedAt: new Date(),
            categoryId: 'default'
        };
        await createFoodReview(newReview);
        fetchData();
    };

    const handleUpdateFood = async (review: any) => {
        await updateFoodAction(review.id, review);
        alert('Review Saved');
    };

    const handleDeleteFood = async (id: string) => {
        if (confirm('Delete this review?')) {
            await deleteFoodReview(id);
            fetchData();
        }
    };

    const updateFoodState = (id: string, field: string, value: any) => {
        setFoodReviews(foodReviews.map(r => r.id === id ? { ...r, [field]: value } : r));
    };


    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
                <form onSubmit={handleLogin} className="max-w-md w-full space-y-4 bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-black rounded-2xl mx-auto flex items-center justify-center mb-4">
                            <span className="text-white font-black text-2xl">A.</span>
                        </div>
                        <h2 className="text-2xl font-black text-black">Admin Access</h2>
                    </div>
                    <input
                        type="password"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-black text-center tracking-[1em] text-xl focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="••••"
                        autoFocus
                    />
                    <button type="submit" className="w-full bg-black text-white font-bold py-4 rounded-xl hover:scale-[1.02] transition shadow-lg">Enter Dashboard</button>
                </form>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} onLogout={() => setIsAuthenticated(false)} />

            <main className="flex-1 p-6 md:p-12 overflow-y-auto h-screen">
                <header className="mb-10 flex justify-between items-center">
                    <h1 className="text-3xl font-black capitalize tracking-tight">{activeTab.replace('-', ' ')}</h1>
                    {loading && <Loader2 className="animate-spin text-gray-400" />}
                </header>

                <div className="max-w-4xl animate-in fade-in duration-500">

                    {/* --- GENERAL CONFIG --- */}
                    {activeTab === 'general' && config && (
                        <div className="space-y-8">
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                                <h3 className="text-lg font-bold border-b border-gray-100 pb-2">Global Settings</h3>
                                <div className="grid gap-4">
                                    <label className="block">
                                        <span className="text-xs font-bold uppercase text-gray-400">Footer Text</span>
                                        <input value={config.footerText} onChange={e => setConfig({ ...config, footerText: e.target.value })} className="mt-1 block w-full p-3 bg-gray-50 rounded-xl" />
                                    </label>
                                    <label className="block">
                                        <span className="text-xs font-bold uppercase text-gray-400">Contact Email</span>
                                        <input value={config.socialLinks?.email || ''} onChange={e => setConfig({ ...config, socialLinks: { ...config.socialLinks, email: e.target.value } })} className="mt-1 block w-full p-3 bg-gray-50 rounded-xl" />
                                    </label>
                                </div>
                                <button onClick={handleSaveConfig} className="px-6 py-3 bg-black text-white rounded-xl font-bold text-sm">Save Configuration</button>
                            </div>
                        </div>
                    )}

                    {/* --- HERO & STATS --- */}
                    {activeTab === 'hero' && config && (
                        <div className="space-y-8">
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                                <h3 className="text-lg font-bold">Hero Section Text</h3>
                                <div className="grid gap-4">
                                    <input value={config.heroTitle} onChange={e => setConfig({ ...config, heroTitle: e.target.value })} className="w-full text-3xl font-black p-4 bg-gray-50 rounded-xl" placeholder="Hero Title" />
                                    <textarea value={config.slogan} onChange={e => setConfig({ ...config, slogan: e.target.value })} className="w-full text-lg p-4 bg-gray-50 rounded-xl resize-none" rows={2} placeholder="Slogan" />
                                </div>
                                <button onClick={handleSaveConfig} className="px-6 py-3 bg-black text-white rounded-xl font-bold text-sm">Update Hero</button>
                            </div>

                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                                <h3 className="text-lg font-bold">Impact Stats</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {(config.stats || []).map((stat: any, i: number) => (
                                        <div key={i} className="p-4 bg-gray-50 rounded-xl text-center relative group">
                                            <input value={stat.value} onChange={e => {
                                                const newStats = [...config.stats];
                                                newStats[i].value = e.target.value;
                                                setConfig({ ...config, stats: newStats });
                                            }} className="text-center w-full font-black text-2xl bg-transparent" placeholder="0+" />
                                            <input value={stat.label} onChange={e => {
                                                const newStats = [...config.stats];
                                                newStats[i].label = e.target.value;
                                                setConfig({ ...config, stats: newStats });
                                            }} className="text-center w-full text-xs font-bold uppercase text-gray-400 bg-transparent" placeholder="LABEL" />
                                            <button onClick={() => {
                                                const newStats = config.stats.filter((_: any, idx: number) => idx !== i);
                                                setConfig({ ...config, stats: newStats });
                                            }} className="absolute top-2 right-2 text-red-300 opacity-0 group-hover:opacity-100"><Trash2 size={14} /></button>
                                        </div>
                                    ))}
                                    <button onClick={() => setConfig({ ...config, stats: [...(config.stats || []), { value: '0+', label: 'New Stat' }] })} className="border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center p-4 text-gray-400 hover:text-black hover:border-black transition">
                                        <Plus size={20} />
                                    </button>
                                </div>
                                <button onClick={handleSaveConfig} className="px-6 py-3 bg-black text-white rounded-xl font-bold text-sm">Save Stats</button>
                            </div>
                        </div>
                    )}

                    {/* --- PORTFOLIO --- */}
                    {activeTab === 'portfolio' && (
                        <div className="space-y-6">
                            {projects.map((p, i) => (
                                <div key={p.id} className="bg-white p-6 rounded-2xl shadow-sm flex flex-col md:flex-row gap-6 relative group">
                                    <div className="w-full md:w-48 space-y-2">
                                        <img src={p.images?.[0] || 'https://via.placeholder.com/300'} className="w-full h-32 object-cover rounded-lg bg-gray-100" />
                                        <input
                                            value={p.images?.[0] || ''}
                                            onChange={e => updateProjectState(p.id, 'images', [e.target.value])}
                                            className="w-full text-xs text-gray-400 bg-gray-50 p-2 rounded"
                                            placeholder="Image URL"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <input value={p.title} onChange={e => updateProjectState(p.id, 'title', e.target.value)} className="w-full font-bold text-lg p-2 bg-transparent focus:bg-gray-50 rounded" placeholder="Title" />
                                        <input value={p.role} onChange={e => updateProjectState(p.id, 'role', e.target.value)} className="w-full text-sm font-bold text-blue-500 uppercase p-2 bg-transparent focus:bg-gray-50 rounded" placeholder="ROLE" />
                                        <textarea value={p.solution} onChange={e => updateProjectState(p.id, 'solution', e.target.value)} className="w-full text-sm text-gray-600 p-2 bg-transparent focus:bg-gray-50 rounded resize-none" placeholder="Solution..." />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button onClick={() => handleUpdateProject(p)} className="p-2 bg-black text-white rounded-lg hover:opacity-80"><Save size={18} /></button>
                                        <button onClick={() => handleDeleteProject(p.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                                    </div>
                                </div>
                            ))}
                            <button onClick={handleAddProject} className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl font-bold text-gray-400 hover:border-black hover:text-black flex items-center justify-center gap-2">
                                <Plus size={20} /> Add Project
                            </button>
                        </div>
                    )}

                    {/* --- FOOD REVIEWS --- */}
                    {activeTab === 'food' && (
                        <div className="space-y-6">
                            {foodReviews.map((r, i) => (
                                <div key={r.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4 relative">
                                    <div className="absolute top-4 right-4 flex gap-2">
                                        <button onClick={() => handleUpdateFood(r)} className="p-2 bg-black text-white rounded-lg hover:opacity-80"><Save size={16} /></button>
                                        <button onClick={() => handleDeleteFood(r.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                                    </div>

                                    <div className="flex justify-between items-start pr-20">
                                        <input value={r.shopName} onChange={e => updateFoodState(r.id, 'shopName', e.target.value)} className="font-bold text-xl w-full" placeholder="Shop Name" />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1 rounded-full w-max">
                                            <span className="text-xs font-bold text-yellow-600">RATING</span>
                                            <input
                                                type="number"
                                                max={10} min={1} step={0.1}
                                                value={r.rating}
                                                onChange={e => updateFoodState(r.id, 'rating', parseFloat(e.target.value))}
                                                className="w-16 font-black text-yellow-700 bg-transparent text-right"
                                            />
                                        </div>
                                        <input value={r.address} onChange={e => updateFoodState(r.id, 'address', e.target.value)} className="p-2 bg-gray-50 rounded-lg text-sm" placeholder="Address" />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <select value={r.dishType} onChange={e => updateFoodState(r.id, 'dishType', e.target.value)} className="p-2 bg-gray-50 rounded-lg font-medium text-sm">
                                            <option value="Bun Bo">Bun Bo</option>
                                            <option value="Com Hen">Com Hen</option>
                                            <option value="Banh Canh">Banh Canh</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <textarea value={r.reviewDetail} onChange={e => updateFoodState(r.id, 'reviewDetail', e.target.value)} className="w-full p-3 bg-gray-50 rounded-lg text-sm resize-none" rows={2} placeholder="Review detail..." />
                                    <input value={r.images?.[0] || ''} onChange={e => updateFoodState(r.id, 'images', [e.target.value])} className="w-full text-xs text-gray-400 p-2 border rounded" placeholder="Image URL" />
                                </div>
                            ))}
                            <button onClick={handleAddFood} className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl font-bold text-gray-400 hover:border-black hover:text-black flex items-center justify-center gap-2">
                                <Plus size={20} /> Add Food Review
                            </button>
                        </div>
                    )}

                    {/* --- BLOG --- */}
                    {activeTab === 'blog' && <PostForm />}

                </div>
            </main>
        </div>
    );
}
