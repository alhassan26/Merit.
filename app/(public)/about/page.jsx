'use client'
import PageTitle from "@/components/PageTitle";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="About Merit" text="Quality products, prices that merit trust." />
            <div className="container py-6 md:py-12 lg:py-16">
                <div className="max-w-3xl mx-auto prose prose-neutral">
                    <h2 className="heading-3 text-neutral-900 mb-6">Our Story</h2>
                    <p className="text-neutral-600 leading-relaxed mb-6">
                        Merit was founded on a simple belief: everyone deserves access to quality products at fair prices.
                        We cut out the middlemen, work directly with trusted manufacturers and sellers, and pass the savings on to you.
                    </p>
                    <p className="text-neutral-600 leading-relaxed mb-6">
                        What started as a small team with a big idea has grown into a marketplace connecting millions of shoppers
                        with thousands of verified sellers worldwide. But our mission remains the same: to make quality accessible.
                    </p>
                    <h2 className="heading-3 text-neutral-900 mb-6">Our Values</h2>
                    <ul className="space-y-4 mb-8">
                        <li className="flex gap-3">
                            <span className="text-brand-500 font-bold text-lg">✦</span>
                            <div>
                                <h3 className="font-semibold text-neutral-900">Transparency</h3>
                                <p className="text-neutral-600">Honest pricing, real reviews, no hidden fees.</p>
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-brand-500 font-bold text-lg">✦</span>
                            <div>
                                <h3 className="font-semibold text-neutral-900">Quality</h3>
                                <p className="text-neutral-600">Every product vetted. Every seller verified.</p>
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-brand-500 font-bold text-lg">✦</span>
                            <div>
                                <h3 className="font-semibold text-neutral-900">Community</h3>
                                <p className="text-neutral-600">Built for shoppers, powered by sellers.</p>
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-brand-500 font-bold text-lg">✦</span>
                            <div>
                                <h3 className="font-semibold text-neutral-900">Sustainability</h3>
                                <p className="text-neutral-600">Conscious commerce for a better future.</p>
                            </div>
                        </li>
                    </ul>
                    <Link href="/shop" className="btn btn-primary btn-lg inline-flex items-center gap-2">
                        Start Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
}