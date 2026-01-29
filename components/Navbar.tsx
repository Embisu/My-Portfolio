import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="w-full glass-nav sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="text-2xl font-black tracking-tighter text-black hover:opacity-80 transition">
                    PHAND<span className="text-gray-400">.</span>
                </Link>

                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/" className="text-sm font-medium text-gray-600 hover:text-black transition">
                        Home
                    </Link>

                    {/* Blog Dropdown */}
                    <div className="relative group">
                        <button className="text-sm font-medium text-gray-600 hover:text-black transition flex items-center gap-1">
                            Blog <span className="text-xs">▾</span>
                        </button>
                        <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                            <div className="py-2">
                                <Link href="/category/SEO" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">SEO</Link>
                                <Link href="/category/AI Marketing" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">AI Marketing</Link>
                                <Link href="/category/General Marketing" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">General Marketing</Link>
                                <Link href="/category/Neuromarketing" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">Neuromarketing</Link>
                            </div>
                        </div>
                    </div>

                    {/* FoodTrip Dropdown */}
                    <div className="relative group">
                        <button className="text-sm font-medium text-gray-600 hover:text-black transition flex items-center gap-1">
                            FoodTrip <span className="text-xs">▾</span>
                        </button>
                        <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                            <div className="py-2">
                                <Link href="/category/Review Hue" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">Review Hue</Link>
                                <Link href="/category/Review Da Nang" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">Review Da Nang</Link>
                            </div>
                        </div>
                    </div>

                    <Link href="/#portfolio" className="text-sm font-medium text-gray-600 hover:text-black transition">
                        Portfolio
                    </Link>
                    <Link href="/#contact" className="text-sm font-medium text-gray-600 hover:text-black transition">
                        Contact
                    </Link>
                </div>
            </div>
        </nav>
    );
}
