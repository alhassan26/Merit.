import Link from "next/link";
import { Mail, MapPin, Phone, Facebook, Instagram, Twitter, Linkedin, ArrowRight } from "lucide-react";

const Footer = () => {
    const linkSections = [
        {
            title: "SHOP",
            links: [
                { text: "All Products", path: '/shop' },
                { text: "New Arrivals", path: '/shop?sort=new' },
                { text: "Best Sellers", path: '/shop?sort=popular' },
                { text: "Categories", path: '/shop' },
            ]
        },
        {
            title: "SUPPORT",
            links: [
                { text: "Help Center", path: '/help' },
                { text: "Shipping Info", path: '/shipping' },
                { text: "Returns & Exchanges", path: '/returns' },
                { text: "Contact Us", path: '/contact' },
            ]
        },
        {
            title: "COMPANY",
            links: [
                { text: "About Merit", path: '/about' },
                { text: "Careers", path: '/careers' },
                { text: "Press", path: '/press' },
                { text: "Become a Seller", path: '/create-store' },
            ]
        },
        {
            title: "LEGAL",
            links: [
                { text: "Privacy Policy", path: '/privacy' },
                { text: "Terms of Service", path: '/terms' },
                { text: "Cookie Policy", path: '/cookies' },
            ]
        }
    ];

    const socialLinks = [
        { icon: Facebook, link: "https://www.facebook.com", label: "Facebook" },
        { icon: Instagram, link: "https://www.instagram.com", label: "Instagram" },
        { icon: Twitter, link: "https://twitter.com", label: "Twitter" },
        { icon: Linkedin, link: "https://www.linkedin.com", label: "LinkedIn" },
    ];

    return (
        <footer className="bg-neutral-900 text-neutral-300" role="contentinfo">
            <div className="container py-12 md:py-16 lg:py-20">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="col-span-2 lg:col-span-1 max-w-xs">
                        <Link href="/" className="inline-block mb-6" aria-label="Merit - Home">
                            <span className="text-3xl font-bold tracking-tight text-white">Merit</span>
                            <span className="text-brand-400">.</span>
                        </Link>
                        <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                            Quality products, prices that merit trust. The premium marketplace for discerning shoppers.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((item, i) => (
                                <a
                                    key={i}
                                    href={item.link}
                                    className="flex items-center justify-center w-10 h-10 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white rounded-lg transition-all duration-fast"
                                    aria-label={item.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <item.icon size={18} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {linkSections.map((section, index) => (
                        <nav key={index} aria-label={section.title}>
                            <h3 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">{section.title}</h3>
                            <ul className="space-y-3">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <Link
                                            href={link.path}
                                            className="text-sm text-neutral-400 hover:text-white transition-colors duration-fast flex items-center gap-1.5 group"
                                        >
                                            {link.text}
                                            <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-fast" aria-hidden="true" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    {/* Contact Column */}
                    <div className="col-span-2 lg:col-span-1">
                        <h3 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">CONTACT</h3>
                        <address className="not-italic space-y-3 text-sm text-neutral-400">
                            <div className="flex items-start gap-3">
                                <Mail className="text-brand-400 flex-shrink-0 mt-0.5" size={16} aria-hidden="true" />
                                <a href="mailto:support@merit.com" className="hover:text-white transition-colors">support@merit.com</a>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone className="text-brand-400 flex-shrink-0 mt-0.5" size={16} aria-hidden="true" />
                                <a href="tel:+18005550123" className="hover:text-white transition-colors">+1 (800) 555-0123</a>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="text-brand-400 flex-shrink-0 mt-0.5" size={16} aria-hidden="true" />
                                <span>123 Merit Avenue, San Francisco, CA 94102</span>
                            </div>
                        </address>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 md:mt-16 pt-8 border-t border-neutral-800">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-neutral-500">
                            &copy; {new Date().getFullYear()} Merit. All rights reserved.
                        </p>
                        <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 text-sm text-neutral-500">
                            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                            <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
                            <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;