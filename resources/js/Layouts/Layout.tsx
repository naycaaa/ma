import { PropsWithChildren } from 'react';
import React, { useState } from 'react';
import { router } from '@inertiajs/react'
import { Search, Menu, X, Home, Newspaper, User, Phone } from 'lucide-react';

export default function Layout({ children }: PropsWithChildren) {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const navigationItems = [
        { label: 'Depan', href: '/home', icon: Home },
        { label: 'Berita', href: '/berita-latihan', icon: Newspaper },
        { label: 'Tentang Saya', href: '/tentang-saya', icon: User },
        { label: 'Kontak', href: '/kontak', icon: Phone }
    ];

    return (
        <main className='bg-gray-100 min-h-screen'>
            <div className="w-full">

                {/* Main Navigation */}
                <nav className="bg-white border-b border-gray-200 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">

                            {/* Logo Section - Left */}
                            <div className="flex-shrink-0 flex items-center">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                        <Newspaper className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-xl font-bold text-gray-900">BeritaKu</span>
                                </div>
                            </div>

                            {/* Navigation Menu - Center (Desktop) */}
                            <div className="hidden md:flex items-center space-x-8">
                                {navigationItems.map((item, index) => (
                                    <a
                                        key={index}
                                        href={item.href}
                                        className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200 flex items-center space-x-1"
                                    >
                                        <item.icon className="h-4 w-4" />
                                        <span>{item.label}</span>
                                    </a>
                                ))}
                            </div>

                            {/* Search Section - Right */}
                            <div className="flex items-center space-x-4">
                                {/* Search Bar */}
                                <div className="hidden sm:flex items-center">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Cari Berita..."
                                            onChange={(e) => {
                                                const query = e.target.value.toLowerCase();
                                                router.get('/home', { search: query }, { preserveState: true });
                                            }}
                                            className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                                        />
                                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    </div>
                                </div>

                                {/* Search Button for Mobile */}
                                <button className="sm:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                    <Search className="h-5 w-5 text-gray-600" />
                                </button>

                                {/* Mobile Menu Button */}
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    {isMenuOpen ? (
                                        <X className="h-6 w-6 text-gray-600" />
                                    ) : (
                                        <Menu className="h-6 w-6 text-gray-600" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    {isMenuOpen && (
                        <div className="md:hidden bg-white border-t border-gray-200">
                            <div className="px-4 py-3 space-y-1">
                                {/* Mobile Search */}
                                <div className="sm:hidden mb-4">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Cari berita..."
                                            onChange={(e) => {
                                                const query = e.target.value.toLowerCase();
                                                router.get('/home', { search: query }, { preserveState: true });
                                            }}
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                                        />
                                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    </div>
                                </div>

                                {/* Mobile Navigation Items */}
                                {navigationItems.map((item, index) => (
                                    <a
                                        key={index}
                                        href={item.href}
                                        className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <item.icon className="h-5 w-5" />
                                        <span className="font-medium">{item.label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </nav>

                <article 
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {children}
                </article>
            </div>
        </main>
    )
}