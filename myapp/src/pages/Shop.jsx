import React from 'react';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

const DUMMY_PRODUCTS = [
    { id: 1, name: 'Premium Wireless Headphones', price: 199, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60', category: 'Electronics' },
    { id: 2, name: 'Ergonomic Office Chair', price: 299, image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&auto=format&fit=crop&q=60', category: 'Home' },
    { id: 3, name: 'Smart Fitness Watch', price: 149, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60', category: 'Electronics' },
    { id: 4, name: 'Minimalist Backpack', price: 89, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60', category: 'Fashion' },
    { id: 5, name: 'Mechanical Keyboard', price: 129, image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a05c?w=500&auto=format&fit=crop&q=60', category: 'Electronics' },
    { id: 6, name: 'Polarized Sunglasses', price: 159, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60', category: 'Fashion' },
];

export default function Shop() {
    const { addToCart } = useCart();

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">All Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {DUMMY_PRODUCTS.map((product) => (
                    <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-lg transition">
                        <div className="aspect-square w-full overflow-hidden bg-gray-100">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                        </div>
                        <div className="p-5 flex flex-col flex-grow">
                            <span className="text-xs font-medium text-indigo-500 mb-1">{product.category}</span>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                            <div className="mt-auto flex items-center justify-between">
                                <span className="text-xl font-bold text-gray-900">${product.price}</span>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-md"
                                    aria-label="Add to cart"
                                >
                                    <Plus className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
