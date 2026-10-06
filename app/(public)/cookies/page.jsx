'use client'
import PageTitle from "@/components/PageTitle";
import { Cookie, ShieldCheck, Eye, Database, Globe, Settings } from "lucide-react";

const cookieCategories = [
    {
        title: "Essential Cookies",
        description: "Required for the website to function properly. Cannot be disabled.",
        icon: ShieldCheck,
        cookies: [
            { name: "session_id", purpose: "Maintains your session while browsing", expires: "Session" },
            { name: "csrf_token", purpose: "Protects against cross-site request forgery", expires: "Session" },
            { name: "cart_id", purpose: "Stores your shopping cart contents", expires: "30 days" },
            { name: "auth_token", purpose: "Keeps you logged in securely", expires: "90 days" },
        ]
    },
    {
        title: "Analytics Cookies",
        description: "Help us understand how visitors interact with our site to improve experience.",
        icon: Database,
        cookies: [
            { name: "_ga", purpose: "Google Analytics - distinguishes users", expires: "2 years" },
            { name: "_gid", purpose: "Google Analytics - distinguishes users", expires: "24 hours" },
            { name: "_gat", purpose: "Google Analytics - throttles request rate", expires: "1 minute" },
            { name: "amplitude_id", purpose: "Amplitude - product analytics", expires: "1 year" },
        ]
    },
    {
        title: "Marketing Cookies",
        description: "Used to deliver relevant ads and measure campaign effectiveness.",
        icon: Eye,
        cookies: [
            { name: "_fbp", purpose: "Facebook Pixel - ad targeting and measurement", expires: "3 months" },
            { name: "_gcl_au", purpose: "Google Ads - conversion tracking", expires: "3 months" },
            { name: "ttclid", purpose: "TikTok Ads - conversion tracking", expires: "30 days" },
        ]
    },
    {
        title: "Preference Cookies",
        description: "Remember your settings and preferences for a personalized experience.",
        icon: Settings,
        cookies: [
            { name: "currency", purpose: "Remembers your preferred currency", expires: "1 year" },
            { name: "language", purpose: "Remembers your preferred language", expires: "1 year" },
            { name: "theme", purpose: "Remembers light/dark mode preference", expires: "1 year" },
            { name: "recent_views", purpose: "Shows recently viewed products", expires: "30 days" },
        ]
    },
];

export default function Cookies() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Cookie Policy" text="Last updated: January 15, 2025. How we use cookies and similar technologies." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-4xl mx-auto space-y-12">
                    <section className="prose prose-neutral">
                        <p className="text-neutral-600 lead mb-6">
                            This policy explains what cookies are, how we use them, and your choices regarding cookies.
                        </p>
                        <h2 className="heading-3 text-neutral-900 mb-4">What Are Cookies?</h2>
                        <p className="text-neutral-600 mb-6">
                            Cookies are small text files stored on your device when you visit a website. They help websites
                            remember your preferences, understand how you use the site, and provide relevant content.
                        </p>
                        <h2 className="heading-3 text-neutral-900 mb-4">Types of Cookies We Use</h2>
                    </section>

                    {cookieCategories.map((category, i) => (
                        <section key={i} className="card overflow-hidden">
                            <div className="p-6 bg-neutral-50 border-b border-neutral-200">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center">
                                        <category.icon className="text-brand-600 size-5" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-neutral-900">{category.title}</h3>
                                        <p className="text-neutral-600 text-sm">{category.description}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="divide-y divide-neutral-200">
                                {category.cookies.map((cookie, j) => (
                                    <div key={j} className="p-6 grid md:grid-cols-3 gap-4 items-center">
                                        <code className="font-mono text-sm bg-neutral-100 px-2 py-1 rounded">{cookie.name}</code>
                                        <p className="text-neutral-600">{cookie.purpose}</p>
                                        <span className="text-neutral-500 text-sm">Expires: {cookie.expires}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}

                    <section className="prose prose-neutral">
                        <h2 className="heading-3 text-neutral-900 mb-4">Your Choices</h2>
                        <ul className="space-y-3 pl-4 list-disc">
                            <li className="text-neutral-600">Accept all cookies (default)</li>
                            <li className="text-neutral-600">Reject non-essential cookies via our cookie banner</li>
                            <li className="text-neutral-600">Manage preferences anytime via the cookie icon in the footer</li>
                            <li className="text-neutral-600">Delete cookies through your browser settings</li>
                            <li className="text-neutral-600">Opt out of Google Analytics: <a href="https://tools.google.com/dlpage/gaoptout" className="text-brand-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out</a></li>
                        </ul>

                        <h2 className="heading-3 text-neutral-900 mt-8 mb-4">Third-Party Cookies</h2>
                        <p className="text-neutral-600 mb-4">
                            Some cookies are set by third-party services we use (Google, Facebook, Amplitude, etc.).
                            These parties have their own privacy policies. We do not control these cookies.
                        </p>

                        <h2 className="heading-3 text-neutral-900 mt-8 mb-4">Contact</h2>
                        <p className="text-neutral-600">
                            Questions about our cookie practices? Contact us at <a href="mailto:privacy@merit.com" className="text-brand-600 hover:underline">privacy@merit.com</a>.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}