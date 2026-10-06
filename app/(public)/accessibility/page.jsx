'use client'
import PageTitle from "@/components/PageTitle";
import { CheckCircle, Eye, Keyboard, Volume2, Brain, MousePointer, HelpCircle, Mail, Phone } from "lucide-react";

const features = [
    { title: "Screen Reader Support", description: "Semantic HTML, ARIA labels, and live regions for announcements", icon: Eye },
    { title: "Keyboard Navigation", description: "Full site navigable via Tab, Enter, Escape, and arrow keys", icon: Keyboard },
    { title: "Focus Management", description: "Visible focus indicators, skip links, and logical tab order", icon: MousePointer },
    { title: "Color Contrast", description: "WCAG AA compliant contrast ratios (4.5:1 text, 3:1 UI)", icon: Eye },
    { title: "Reduced Motion", description: "Respects prefers-reduced-motion for animations and transitions", icon: Brain },
    { title: "Text Resizing", description: "Content reflows at 200% zoom without horizontal scrolling", icon: Eye },
    { title: "Audio Alternatives", description: "Transcripts for audio, captions for video content", icon: Volume2 },
    { title: "Error Prevention", description: "Clear labels, validation messages, and confirmation dialogs", icon: HelpCircle },
];

const standards = [
    { name: "WCAG 2.2 Level AA", status: "Compliant", details: "All success criteria met" },
    { name: "Section 508", status: "Compliant", details: "US federal accessibility standard" },
    { name: "EN 301 549", status: "Compliant", details: "European accessibility standard" },
    { name: "ADA Title III", status: "Compliant", details: "US public accommodation standard" },
];

const testing = [
    "Automated testing with axe-core in CI/CD pipeline",
    "Manual testing with NVDA (Windows), VoiceOver (Mac/iOS), JAWS (Windows)",
    "Keyboard-only navigation testing on every release",
    "Color contrast verification with automated tools",
    "Zoom and reflow testing at 200%, 400%",
    "Regular audits by third-party accessibility experts",
];

export default function Accessibility() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Accessibility Statement" text="We're committed to making Merit accessible to everyone. WCAG 2.2 AA compliant." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-4xl mx-auto space-y-16">
                    <section className="prose prose-neutral">
                        <p className="text-neutral-600 lead mb-6">
                            At Merit, we believe everyone deserves a great shopping experience. We're committed to ensuring our website
                            and mobile app are accessible to people of all abilities, in line with WCAG 2.2 Level AA guidelines.
                        </p>
                        <p className="text-neutral-600 mb-6">
                            This statement describes our accessibility features, known limitations, and how to report issues.
                        </p>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Accessibility Features</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {features.map((feature, i) => (
                                <article key={i} className="card p-6 flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center">
                                        <feature.icon className="text-brand-600 size-6" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-neutral-900 mb-1">{feature.title}</h3>
                                        <p className="text-neutral-600 text-sm">{feature.description}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Standards Compliance</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left" role="table">
                                <thead>
                                    <tr className="border-b border-neutral-200">
                                        <th className="pb-3 font-semibold text-neutral-900">Standard</th>
                                        <th className="pb-3 font-semibold text-neutral-900">Status</th>
                                        <th className="pb-3 font-semibold text-neutral-900">Details</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-100">
                                    {standards.map((standard, i) => (
                                        <tr key={i}>
                                            <td className="py-4 font-medium text-neutral-900">{standard.name}</td>
                                            <td className="py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-full">
                                                    <CheckCircle size={14} aria-hidden="true" />
                                                    {standard.status}
                                                </span>
                                            </td>
                                            <td className="py-4 text-neutral-600">{standard.details}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Testing & Quality Assurance</h2>
                        <ul className="space-y-3 pl-4 list-disc">
                            {testing.map((item, i) => (
                                <li key={i} className="text-neutral-600 leading-relaxed">{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Known Limitations</h2>
                        <div className="card p-6 border-amber-200 bg-amber-50">
                            <ul className="space-y-2 pl-4 list-disc">
                                <li className="text-neutral-700">Some third-party widgets (chat, payment) may not fully meet our standards</li>
                                <li className="text-neutral-700">User-generated content (reviews, photos) may lack alt text</li>
                                <li className="text-neutral-700">Complex data visualizations may be difficult for screen readers</li>
                                <li className="text-neutral-700">We're continuously working to improve these areas</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Report an Issue</h2>
                        <div className="card p-6 md:p-8">
                            <p className="text-neutral-600 mb-6">If you encounter an accessibility barrier, please let us know. We take all feedback seriously.</p>
                            <div className="grid md:grid-cols-3 gap-6">
                                <a href="mailto:accessibility@merit.com" className="btn btn-primary btn-lg justify-center">
                                    <Mail className="size-5" aria-hidden="true" />
                                    Email Us
                                </a>
                                <a href="/contact" className="btn btn-secondary btn-lg justify-center">
                                    <HelpCircle className="size-5" aria-hidden="true" />
                                    Contact Form
                                </a>
                                <a href="tel:+18005550123" className="btn btn-secondary btn-lg justify-center">
                                    <Phone className="size-5" aria-hidden="true" />
                                    Call Us
                                </a>
                            </div>
                            <p className="text-sm text-neutral-500 mt-4 text-center">We aim to respond within 2 business days.</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Accessibility Help</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <article className="card p-6">
                                <h3 className="font-semibold text-neutral-900 mb-3">Keyboard Shortcuts</h3>
                                <dl className="space-y-2 text-sm">
                                    <div className="flex justify-between"><dt className="text-neutral-600">Skip to main content</dt><dd className="font-mono bg-neutral-100 px-2 py-0.5 rounded">Tab (first focus)</dd></div>
                                    <div className="flex justify-between"><dt className="text-neutral-600">Search</dt><dd className="font-mono bg-neutral-100 px-2 py-0.5 rounded">/</dd></div>
                                    <div className="flex justify-between"><dt className="text-neutral-600">Open cart</dt><dd className="font-mono bg-neutral-100 px-2 py-0.5 rounded">C</dd></div>
                                    <div className="flex justify-between"><dt className="text-neutral-600">Close modal</dt><dd className="font-mono bg-neutral-100 px-2 py-0.5 rounded">Escape</dd></div>
                                </dl>
                            </article>
                            <article className="card p-6">
                                <h3 className="font-semibold text-neutral-900 mb-3">Browser Features</h3>
                                <ul className="space-y-2 text-sm text-neutral-600">
                                    <li>• Zoom: Ctrl/Cmd + Plus/Minus</li>
                                    <li>• Reset zoom: Ctrl/Cmd + 0</li>
                                    <li>• Reader mode: F9 (Firefox) / Ctrl+Shift+R (Chrome)</li>
                                    <li>• High contrast: OS-level settings</li>
                                </ul>
                            </article>
                        </div>
                    </section>

                    <p className="text-center text-sm text-neutral-500">
                        Last reviewed: January 15, 2025 | Next review: July 15, 2025
                    </p>
                </div>
            </div>
        </div>
    );
}