'use client'
import PageTitle from "@/components/PageTitle";
import { Download, ExternalLink, Newspaper, Tv, Radio } from "lucide-react";

const pressItems = [
    { title: "Merit Raises $50M Series B to Expand Global Marketplace", outlet: "TechCrunch", date: "March 15, 2025", type: "article", link: "#" },
    { title: "How Merit is Redefining Fair Pricing in E-commerce", outlet: "Forbes", date: "February 28, 2025", type: "article", link: "#" },
    { title: "The Future of Online Shopping: Interview with Merit CEO", outlet: "Bloomberg Technology", date: "January 10, 2025", type: "video", link: "#" },
    { title: "Merit Launches Sustainable Product Line", outlet: "The Wall Street Journal", date: "December 5, 2024", type: "article", link: "#" },
    { title: "E-commerce Disruptor Merit Hits 10M Users", outlet: "CNBC", date: "November 20, 2024", type: "video", link: "#" },
    { title: "Why Direct-to-Consumer Marketplaces Are Winning", outlet: "Harvard Business Review", date: "October 15, 2024", type: "article", link: "#" },
];

const assets = [
    { title: "Brand Guidelines", description: "Logo usage, colors, typography, and voice", icon: Download, link: "#" },
    { title: "Press Kit (ZIP)", description: "High-res logos, product photos, team photos", icon: Download, link: "#" },
    { title: "Company Fact Sheet", description: "Key metrics, leadership bios, company history", icon: Download, link: "#" },
    { title: "Product Screenshots", description: "App and web screenshots for editorial use", icon: Download, link: "#" },
];

export default function Press() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Press & Media" text="Latest coverage, brand assets, and media resources." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-4xl mx-auto space-y-16">
                    <section>
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                            <h2 className="heading-3 text-neutral-900">Recent Coverage</h2>
                            <a href="/press-kit" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
                                View All <ExternalLink size={14} aria-hidden="true" />
                            </a>
                        </div>
                        <div className="space-y-4">
                            {pressItems.map((item, i) => (
                                <article key={i} className="card p-6 flex flex-col md:flex-row md:items-center gap-4 group">
                                    <div className="flex-shrink-0 w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center">
                                        {item.type === 'video' ? <Tv className="text-neutral-600 size-6" aria-hidden="true" /> : <Newspaper className="text-neutral-600 size-6" aria-hidden="true" />}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-neutral-900 group-hover:text-brand-600 transition-colors">{item.title}</h3>
                                        <div className="flex items-center gap-3 mt-1 text-sm text-neutral-500">
                                            <span className="font-medium text-neutral-700">{item.outlet}</span>
                                            <span>•</span>
                                            <time>{item.date}</time>
                                        </div>
                                    </div>
                                    <a href={item.link} className="btn btn-secondary btn-sm self-end md:self-center" target="_blank" rel="noopener noreferrer">
                                        Read <ExternalLink size={12} aria-hidden="true" />
                                    </a>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Press Assets</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {assets.map((asset, i) => (
                                <a key={i} href={asset.link} className="card p-6 flex items-center gap-4 hover:shadow-md transition-shadow group">
                                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                                        <asset.icon className="text-brand-600 size-6" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-neutral-900 group-hover:text-brand-600 transition-colors">{asset.title}</h3>
                                        <p className="text-neutral-600 text-sm">{asset.description}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>

                    <section className="card p-6 md:p-8 border-2 border-dashed border-neutral-300">
                        <h3 className="font-semibold text-neutral-900 mb-2">Media Inquiries</h3>
                        <p className="text-neutral-600 mb-4">For press requests, interview requests, or media partnerships, contact our communications team:</p>
                        <a href="mailto:press@merit.com" className="text-brand-600 hover:text-brand-700 font-medium">press@merit.com</a>
                    </section>
                </div>
            </div>
        </div>
    );
}