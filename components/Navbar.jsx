'use client'

import { Search, ShoppingCart, Menu, X, User, LogIn, LogOut, Settings, Bell, ShieldCheckIcon, LayoutList } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useSession, signOut } from "next-auth/react";
import Logo from "./Logo";

const Navbar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session, status } = useSession();

    const [search, setSearch] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [hasStore, setHasStore] = useState(false);
    const [storeCheckLoading, setStoreCheckLoading] = useState(true);

    const cartCount = useSelector(state => state.cart.total);

    // Check if user has a store
    useEffect(() => {
        if (status === 'authenticated' && session?.user?.id) {
            const checkStore = async () => {
                try {
                    const res = await fetch('/api/stores');
                    const data = await res.json();
                    if (data.success) {
                        const store = data.data.find((s) => s.userId === session.user.id && s.status === 'approved');
                        setHasStore(!!store);
                    }
                } catch (error) {
                    console.error('Failed to check store:', error);
                } finally {
                    setStoreCheckLoading(false);
                }
            };
            checkStore();
        } else if (status === 'unauthenticated') {
            setHasStore(false);
            setStoreCheckLoading(false);
        }
    }, [status, session]);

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
                    <Logo size="lg" showTagline isPlus={session?.user?.isPlus} />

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

                        {/* Account - Conditional based on auth status */}
                        {status === 'authenticated' ? (
                            <div className="relative">
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center gap-2 p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                                    aria-label="User menu"
                                    aria-expanded={userMenuOpen}
                                    aria-haspopup="true"
                                >
                                    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                                        {session?.user?.image ? (
                                            <img
                                                src={session.user.image}
                                                alt=""
                                                className="w-8 h-8 rounded-full"
                                            />
                                        ) : (
                                            <User size={16} className="text-brand-600" aria-hidden="true" />
                                        )}
                                    </div>
                                    <span className="hidden sm:block font-medium text-neutral-900">
                                        {session?.user?.name || 'Account'}
                                    </span>
                                </button>

                                {userMenuOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-neutral-200 py-2 z-50 animate-scale-in">
                                            <div className="px-4 py-3 border-b border-neutral-200">
                                                <p className="font-medium text-neutral-900 text-sm">{session?.user?.name || 'User'}</p>
                                                <p className="text-xs text-neutral-500 truncate">{session?.user?.email}</p>
                                            </div>
                                            <Link
                                                href="/account"
                                                className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                                                onClick={() => setUserMenuOpen(false)}
                                            >
                                                <User size={16} aria-hidden="true" />
                                                My Account
                                            </Link>
                                            <Link
                                                href="/orders"
                                                className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                                                onClick={() => setUserMenuOpen(false)}
                                            >
                                                <ShoppingCart size={16} aria-hidden="true" />
                                                My Orders
                                            </Link>
                                            <Link
                                                href={hasStore ? '/store' : '/create-store'}
                                                className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                                                onClick={() => setUserMenuOpen(false)}
                                            >
                                                {hasStore ? (
                                                    <>
                                                        <LayoutList size={16} aria-hidden="true" />
                                                        Go to your store
                                                    </>
                                                ) : (
                                                    <>
                                                        <Settings size={16} aria-hidden="true" />
                                                        Become a Seller
                                                    </>
                                                )}
                                            </Link>
                                            {session?.user?.role === 'admin' && (
                                                <Link
                                                    href="/admin"
                                                    className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                                                    onClick={() => setUserMenuOpen(false)}
                                                >
                                                    <ShieldCheckIcon size={16} aria-hidden="true" />
                                                    Admin Dashboard
                                                </Link>
                                            )}
                                            <hr className="divider my-2" />
                                            <button
                                                onClick={() => signOut({ callbackUrl: '/' })}
                                                className="flex items-center gap-3 px-4 py-2 text-sm text-error hover:bg-error/10 w-full text-left"
                                            >
                                                <LogOut size={16} aria-hidden="true" />
                                                Sign Out
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="btn btn-primary btn-sm hidden sm:flex"
                            >
                                <LogIn size={16} aria-hidden="true" />
                                <span>Sign In</span>
                            </Link>
                        )}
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
                            {status === 'authenticated' ? (
                                <>
                                    <Link
                                        href="/account"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="btn btn-primary btn-md w-full justify-center"
                                    >
                                        <User size={16} aria-hidden="true" />
                                        <span>My Account</span>
                                    </Link>
                                    <Link
                                        href="/orders"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="btn btn-secondary btn-md w-full justify-center"
                                    >
                                        <ShoppingCart size={16} aria-hidden="true" />
                                        <span>My Orders</span>
                                    </Link>
                                    <Link
                                        href={hasStore ? '/store' : '/create-store'}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="btn btn-secondary btn-md w-full justify-center gap-2"
                                    >
                                        {hasStore ? (
                                            <>
                                                <LayoutList size={16} aria-hidden="true" />
                                                <span>Go to your store</span>
                                            </>
                                        ) : (
                                            <>
                                                <Settings size={16} aria-hidden="true" />
                                                <span>Become a Seller</span>
                                            </>
                                        )}
                                    </Link>
                                    {session?.user?.role === 'admin' && (
                                        <Link
                                            href="/admin"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="btn btn-secondary btn-md w-full justify-center gap-2"
                                        >
                                            <ShieldCheckIcon size={16} aria-hidden="true" />
                                            <span>Admin Dashboard</span>
                                        </Link>
                                    )}
                                    <button
                                        onClick={() => signOut({ callbackUrl: '/' })}
                                        className="btn btn-error btn-md w-full justify-center"
                                    >
                                        <LogOut size={16} aria-hidden="true" />
                                        <span>Sign Out</span>
                                    </button>
                                </>
                            ) : (
                                <>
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
                                </>
                            )}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;