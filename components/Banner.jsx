'use client'

import { X } from 'lucide-react';
import React from 'react'
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

export default function Banner() {
    const [isOpen, setIsOpen] = React.useState(true);
    const [coupon, setCoupon] = useState(null);
    const { data: session } = useSession();

    useEffect(() => {
        const fetchActiveCoupon = async () => {
            try {
                const res = await fetch('/api/admin/coupons');
                const data = await res.json();
                if (data.success && data.data.length > 0) {
                    // Find first active public coupon that's for new users or all users
                    const now = new Date();
                    const activeCoupon = data.data.find(c => {
                        const expiresAt = new Date(c.expiresAt);
                        return c.isPublic && (c.forNewUser || !c.forNewUser) && expiresAt > now;
                    });
                    if (activeCoupon) {
                        setCoupon(activeCoupon);
                    } else {
                        setIsOpen(false);
                    }
                } else {
                    setIsOpen(false);
                }
            } catch (error) {
                console.error('Failed to fetch coupon:', error);
                setIsOpen(false);
            }
        };
        fetchActiveCoupon();
    }, []);

    const handleClaim = () => {
        if (coupon?.code) {
            setIsOpen(false);
            toast.success('Coupon copied to clipboard!');
            navigator.clipboard.writeText(coupon.code);
        }
    };

    if (!isOpen || !coupon) return null;

    return (
        <div className="w-full px-6 py-2 font-medium text-sm text-white text-center bg-brand-600 animate-slide-down">
            <div className='flex items-center justify-between max-w-7xl mx-auto gap-4'>
                <p className="text-balance">
                    Get {coupon.discount}% OFF with code <strong>{coupon.code}</strong>
                    {coupon.forNewUser && <span className="ml-2 px-2 py-0.5 text-xs bg-white/20 rounded">New users only</span>}
                </p>
                <div className="flex items-center gap-3 shrink-0">
                    <button
                        onClick={handleClaim}
                        type="button"
                        className="btn btn-secondary btn-sm text-white bg-white/10 border-white/20 hover:bg-white/20 whitespace-nowrap"
                    >
                        Copy Code
                    </button>
                    <Link
                        href="/shop"
                        className="btn btn-secondary btn-sm text-white bg-white/10 border-white/20 hover:bg-white/20 whitespace-nowrap"
                    >
                        Shop Now
                    </Link>
                    <button
                        onClick={() => setIsOpen(false)}
                        type="button"
                        className="p-1 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                        aria-label="Dismiss banner"
                    >
                        <X size={16} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>
    );
};