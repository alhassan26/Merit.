'use client'

import { Search, ShoppingCart, Menu, X, User, LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Logo from "./Logo";

const Navbar = () => {
    const router = useRouter();
    const pathname = usePathname();

    const [search, setSearch] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const cartCount = useSelector(state => state.cart.total);

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            router.push(`/shop?search=${encodeURIComponent(search.trim())}`);
            setSearch('');
            setSearchOpen(false);
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigation = [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className={`sticky top-0 z-[200] transition-all duration-normal ${
            isScrolled
                ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-neutral-200'
                : 'bg-white border-b border-neutral-200'
        }`}>
            <div className="container">
                <div className="flex items-center justify-between h-16 md:h-18">
                    {/* Logo */}
                    <Logo size="lg" showTagline />

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`text-sm font-medium transition-colors duration-fast relative ${
                                    pathname === item.href
                                        ? 'text-neutral-900'
                                        : 'text-neutral-600 hover:text-neutral-900'
                                }`}
                            >
                                {item.name}
                                {pathname === item.href && (
                                    <span className="absolute bottom-[-8px] left-0 right-0 h-0.5 bg-brand-600 rounded-full" />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center gap-4">
                        {/* Search */}
                        <div className="relative">
                            <form onSubmit={handleSearch} className="flex items-center">
                                <label htmlFor="header-search" className="sr-only">Search products</label>
                                <Search
                                    className="absolute left-4 text-neutral-400 pointer-events-none"
                                    size={18}
                                    aria-hidden="true"
                                />
                                <input
                                    id="header-search"
                                    type="search"
                                    placeholder="Search products..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="input pl-10 pr-4 w-64 md:w-80 bg-neutral-50 border-neutral-200 focus:border-brand-500 focus:ring-brand-100 text-sm"
                                    aria-label="Search products"
                                    autoComplete="off"
                                />
                            </form>
                        </div>

                        {/* Cart */}
                        <Link
                            href="/cart"
                            className="relative flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors duration-fast p-2 rounded-lg hover:bg-neutral-100"
                            aria-label={`Shopping cart${cartCount > 0 ? ` with ${cartCount} items` : ''}`}
                        >
                            <ShoppingCart size={20} aria-hidden="true" />
                            <span className="hidden sm:inline font-medium">Cart</span>
                            {cartCount > 0 && (
                                <span
                                    className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center text-[10px] font-semibold text-white bg-brand-600 rounded-full px-1.5"
                                    aria-label={`${cartCount} items in cart`}
                                >
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Account / Login */}
                        <Link
                            href="/login"
                            className="btn btn-primary btn-sm hidden sm:flex"
                        >
                            <LogIn size={16} aria-hidden="true" />
                            <span>Sign In</span>
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex lg:hidden items-center gap-2">
                        {/* Search Toggle */}
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                            aria-label="Search"
                            aria-expanded={searchOpen}
                        >
                            <Search size={20} aria-hidden="true" />
                        </button>

                        {/* Cart */}
                        <Link
                            href="/cart"
                            className="relative p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                            aria-label={`Shopping cart${cartCount > 0 ? ` with ${cartCount} items` : ''}`}
                        >
                            <ShoppingCart size={20} aria-hidden="true" />
                            {cartCount > 0 && (
                                <span
                                    className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center text-[10px] font-semibold text-white bg-brand-600 rounded-full px-1.5"
                                >
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Search */}
                {searchOpen && (
                    <div className="lg:hidden animate-slide-down border-t border-neutral-200 bg-white px-4 py-4">
                        <form onSubmit={handleSearch} className="flex items-center gap-2">
                            <label htmlFor="mobile-search" className="sr-only">Search products</label>
                            <Search className="text-neutral-400" size={18} aria-hidden="true" />
                            <input
                                id="mobile-search"
                                type="search"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="input flex-1 bg-neutral-50 border-neutral-200 focus:border-brand-500 focus:ring-brand-100"
                                autoFocus
                                autoComplete="off"
                            />
                        </form>
                    </div>
                )}

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div
                        id="mobile-menu"
                        className="lg:hidden animate-slide-down border-t border-neutral-200 bg-white px-4 py-4"
                        role="navigation"
                        aria-label="Mobile navigation"
                    >
                        <nav className="flex flex-col gap-1">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                        pathname === item.href
                                            ? 'bg-brand-50 text-brand-700'
                                            : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <hr className="divider my-3" />
                            <Link
                                href="/login"
                                onClick={() => setMobileMenuOpen(false)}
                                className="btn btn-primary btn-md w-full justify-center"
                            >
                                <LogIn size={16} aria-hidden="true" />
                                <span>Sign In</span>
                            </Link>
                            <Link
                                href="/create-store"
                                onClick={() => setMobileMenuOpen(false)}
                                className="btn btn-secondary btn-md w-full justify-center"
                            >
                                <span>Become a Seller</span>
                            </Link>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;