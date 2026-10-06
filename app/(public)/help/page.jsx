'use client'
import Link from "next/link";
import PageTitle from "@/components/PageTitle";
import { Search, ChevronDown, ChevronUp, LifeBuoy, Truck, RotateCcw, ShieldCheck, MessageSquare } from "lucide-react";
import { useState } from "react";

const faqs = [
    { question: "How do I place an order?", answer: "Browse our shop, add items to your cart, and proceed to checkout. You can check out as a guest or create an account for faster future orders." },
    { question: "What payment methods do you accept?", answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay." },
    { question: "How can I track my order?", answer: "Once your order ships, you'll receive an email with tracking information. You can also view order status in your account under 'Orders'." },
    { question: "What is your return policy?", answer: "We offer a 30-day return policy on most items. Products must be in original condition with tags attached. See our Returns page for details." },
    { question: "How do I contact customer support?", answer: "You can reach us via email at support@merit.com, call +1 (800) 555-0123, or use the contact form on our Contact page." },
    { question: "Do you ship internationally?", answer: "Yes, we ship to over 100 countries. Shipping rates and delivery times vary by destination. Check the Shipping Info page for details." },
];

const categories = [
    { title: "Orders & Payments", icon: ShieldCheck, articles: 12 },
    { title: "Shipping & Delivery", icon: Truck, articles: 8 },
    { title: "Returns & Exchanges", icon: RotateCcw, articles: 6 },
    { title: "Account & Settings", icon: MessageSquare, articles: 5 },
];

export default function Help() {
    const [search, setSearch] = useState('');
    const [openFaq, setOpenFaq] = useState(null);

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen">
            <PageTitle heading="Help Center" text="Find answers to common questions or browse by category." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-3xl mx-auto">
                    <div className="relative mb-12">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 size-5" aria-hidden="true" />
                        <input
                            type="search"
                            placeholder="Search help articles..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="input pl-12 py-4 text-lg"
                            autoFocus
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        {categories.map((cat, i) => (
                            <Link key={i} href={`/help#${cat.title.toLowerCase().replace(/\s+/g, '-')}`} className="card p-6 hover:shadow-md transition-shadow group">
                                <div className="flex items-center gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                                        <cat.icon className="text-brand-600 size-6" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-neutral-900 group-hover:text-brand-600 transition-colors">{cat.title}</h3>
                                        <p className="text-sm text-neutral-500">{cat.articles} articles</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="space-y-4" role="list" aria-label="Frequently asked questions">
                        {filteredFaqs.map((faq, i) => (
                            <article key={i} className="card overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full px-6 py-4 flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                                    aria-expanded={openFaq === i}
                                >
                                    <h3 className="font-medium text-neutral-900 pr-4">{faq.question}</h3>
                                    {openFaq === i ? <ChevronUp className="text-neutral-400 size-5 flex-shrink-0" aria-hidden="true" /> : <ChevronDown className="text-neutral-400 size-5 flex-shrink-0" aria-hidden="true" />}
                                </button>
                                {openFaq === i && (
                                    <div className="px-6 pb-6 border-t border-neutral-200 animate-fade-in">
                                        <p className="text-neutral-600 leading-relaxed">{faq.answer}</p>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>

                    {filteredFaqs.length === 0 && (
                        <div className="text-center py-12">
                            <LifeBuoy className="mx-auto text-neutral-300 size-12 mb-4" aria-hidden="true" />
                            <h3 className="text-neutral-900 mb-2">No results found</h3>
                            <p className="text-neutral-500">Try different keywords or browse categories above.</p>
                        </div>
                    )}

                    <div className="mt-12 text-center">
                        <p className="text-neutral-600 mb-4">Still can't find what you're looking for?</p>
                        <a href="/contact" className="btn btn-primary btn-lg inline-flex items-center gap-2">
                            <MessageSquare size={18} aria-hidden="true" />
                            Contact Support
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}