'use client'
import PageTitle from "@/components/PageTitle";
import Link from "next/link";
import { Briefcase, Users, Heart, Zap, Globe, Coffee } from "lucide-react";

const benefits = [
    { title: "Competitive Salary", description: "Top-tier compensation with equity packages", icon: Briefcase },
    { title: "Health & Wellness", description: "Comprehensive medical, dental, vision, and mental health support", icon: Heart },
    { title: "Flexible Work", description: "Remote-first with optional office hubs in SF, NYC, London", icon: Globe },
    { title: "Learning Budget", description: "$2,000/year for courses, conferences, and certifications", icon: Zap },
    { title: "Team Retreats", description: "Annual all-company offsites and quarterly team gatherings", icon: Users },
    { title: "Premium Coffee", description: "Barista-quality coffee and snacks in all offices", icon: Coffee },
];

const openRoles = [
    { title: "Senior Frontend Engineer", department: "Engineering", location: "San Francisco / Remote", type: "Full-time" },
    { title: "Product Designer", department: "Design", location: "New York / Remote", type: "Full-time" },
    { title: "Backend Engineer (Node.js)", department: "Engineering", location: "Remote", type: "Full-time" },
    { title: "DevOps Engineer", department: "Engineering", location: "Remote", type: "Full-time" },
    { title: "Customer Success Manager", department: "Support", location: "Remote", type: "Full-time" },
    { title: "Marketing Lead", department: "Marketing", location: "San Francisco", type: "Full-time" },
];

export default function Careers() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Join Our Team" text="Building the future of commerce. We're looking for curious, driven people to shape Merit." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-4xl mx-auto space-y-16">
                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Why Merit?</h2>
                        <p className="text-neutral-600 text-lg mb-8 max-w-2xl">
                            We're a small team making a big impact. Every line of code, every design decision, every customer interaction matters.
                            We value ownership, craft, and kindness — and we're building a culture where great people do their best work.
                        </p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {benefits.map((benefit, i) => (
                                <article key={i} className="card p-6">
                                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-4">
                                        <benefit.icon className="text-brand-600 size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-semibold text-neutral-900 mb-2">{benefit.title}</h3>
                                    <p className="text-neutral-600 text-sm">{benefit.description}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Open Positions</h2>
                        <div className="space-y-4">
                            {openRoles.map((role, i) => (
                                <article key={i} className="card p-6 hover:shadow-md transition-shadow group">
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 group-hover:text-brand-600 transition-colors">{role.title}</h3>
                                            <div className="flex flex-wrap gap-3 mt-2 text-sm text-neutral-500">
                                                <span className="px-2 py-1 bg-neutral-100 rounded-full">{role.department}</span>
                                                <span className="px-2 py-1 bg-neutral-100 rounded-full">{role.location}</span>
                                                <span className="px-2 py-1 bg-brand-50 text-brand-700 rounded-full">{role.type}</span>
                                            </div>
                                        </div>
                                        <Link href={`/careers/${role.title.toLowerCase().replace(/\s+/g, '-')}`} className="btn btn-secondary btn-sm group-hover:bg-brand-50">
                                            View Details
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="card p-8 md:p-12 bg-brand-50 border-brand-200 text-center">
                        <h2 className="heading-3 text-neutral-900 mb-4">Don't see your role?</h2>
                        <p className="text-neutral-600 mb-6 max-w-md mx-auto">We're always looking for exceptional talent. Send us your portfolio and tell us why you'd be a great fit.</p>
                        <a href="mailto:careers@merit.com" className="btn btn-primary btn-lg inline-flex items-center gap-2">
                            Email Us
                        </a>
                    </section>
                </div>
            </div>
        </div>
    );
}