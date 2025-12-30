import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, LogOut, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';

export default function Navbar() {
    const { cartCount } = useCart();
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="text-2xl font-bold text-indigo-600">
                        ShopFire
                    </Link>

                    <div className="hidden md:flex space-x-8 items-center">
                        <Link to="/" className="text-gray-700 hover:text-indigo-600 transition">Home</Link>
                        <Link to="/shop" className="text-gray-700 hover:text-indigo-600 transition">Shop</Link>
                        {currentUser && <Link to="/my-orders" className="text-gray-700 hover:text-indigo-600 transition">Orders</Link>}
                    </div>

                    <div className="flex items-center space-x-6">
                        <Link to="/cart" className="relative text-gray-700 hover:text-indigo-600 transition">
                            <ShoppingCart className="h-6 w-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {currentUser ? (
                            <div className="flex items-center gap-4">
                                <Link to="/my-orders" className="text-gray-700 hover:text-indigo-600 transition hidden md:block">
                                    <Package className="h-6 w-6" />
                                </Link>
                                <button onClick={handleLogout} className="text-gray-700 hover:text-red-600 transition" title="Logout">
                                    <LogOut className="h-6 w-6" />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="text-gray-700 hover:text-indigo-600 transition">
                                <User className="h-6 w-6" />
                            </Link>
                        )}

                        <button className="md:hidden text-gray-700">
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
