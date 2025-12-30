import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <section className="relative bg-indigo-600 rounded-3xl overflow-hidden text-white shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90"></div>
                <div className="relative px-8 py-20 sm:px-12 sm:py-32 flex flex-col items-center text-center">
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
                        Summer Collection 2025
                    </h1>
                    <p className="text-lg sm:text-xl text-indigo-100 max-w-2xl mb-10">
                        Discover the hottest trends of the season. Premium quality, sustainable materials, and style that speaks for itself.
                    </p>
                    <Link
                        to="/shop"
                        className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-indigo-600 bg-white hover:bg-gray-50 transition shadow-lg"
                    >
                        Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </div>
            </section>

            {/* Categories / Featured (Placeholder) */}
            <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Categories</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {['Electronics', 'Fashion', 'Home & Living'].map((cat) => (
                        <div key={cat} className="group relative bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition aspect-video flex items-center justify-center border border-gray-100 cursor-pointer">
                            <div className="absolute inset-0 bg-gray-200 group-hover:bg-gray-300 transition opacity-20"></div>
                            <h3 className="text-xl font-semibold text-gray-800 z-10">{cat}</h3>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
