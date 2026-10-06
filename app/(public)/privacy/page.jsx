'use client'
import PageTitle from "@/components/PageTitle";
import { ShieldCheck, Mail, Database, Globe, Lock, User, Trash2, AlertTriangle } from "lucide-react";

const sections = [
    {
        title: "Information We Collect",
        items: [
            "Account information: name, email, password (hashed), phone number",
            "Order information: purchase history, shipping/billing addresses, payment method (tokenized)",
            "Usage data: pages visited, search queries, device information, IP address",
            "Communications: emails, chat logs, support tickets",
            "Cookies and tracking: see our Cookie Policy for details"
        ],
        icon: Database
    },
    {
        title: "How We Use Your Data",
        items: [
            "Process and fulfill orders, including shipping and returns",
            "Communicate about your account, orders, and promotions (with consent)",
            "Improve our website, products, and services through analytics",
            "Prevent fraud, ensure security, and comply with legal obligations",
            "Personalize your experience and recommend relevant products"
        ],
        icon: ShieldCheck
    },
    {
        title: "Data Sharing",
        items: [
            "Service providers: payment processors, shipping carriers, hosting (under strict contracts)",
            "Sellers: name, shipping address, and order details for fulfillment only",
            "Legal requirements: when required by law, court order, or to protect rights",
            "Business transfers: in case of merger, acquisition, or asset sale (with notice)",
            "We do NOT sell your personal data to third parties"
        ],
        icon: Globe
    },
    {
        title: "Your Rights",
        items: [
            "Access: Request a copy of your personal data",
            "Correction: Update inaccurate or incomplete information",
            "Deletion: Request deletion of your data (subject to legal obligations)",
            "Portability: Receive your data in a structured, commonly used format",
            "Opt-out: Unsubscribe from marketing emails anytime",
            "Restriction: Limit how we process your data in certain cases"
        ],
        icon: User
    },
    {
        title: "Data Retention",
        items: [
            "Account data: Retained while your account is active",
            "Order history: Retained for 7 years for tax and legal compliance",
            "Marketing data: Retained until you unsubscribe or 2 years of inactivity",
            "Analytics data: Aggregated/anonymized data retained indefinitely",
            "You can request account deletion at any time from settings"
        ],
        icon: Trash2
    },
    {
        title: "Security",
        items: [
            "Encryption: TLS 1.3 for data in transit, AES-256 for data at rest",
            "Access controls: Role-based access, principle of least privilege",
            "Regular audits: Annual third-party security assessments",
            "Incident response: 72-hour breach notification per GDPR",
            "We never store full credit card numbers on our servers"
        ],
        icon: Lock
    },
    {
        title: "International Transfers",
        items: [
            "Data may be processed in the US and other countries",
            "We use Standard Contractual Clauses for EU/UK data transfers",
            "Adequacy decisions applied where available",
            "You can request details of safeguards in place"
        ],
        icon: Globe
    },
    {
        title: "Children's Privacy",
        items: [
            "Our services are not directed to children under 16",
            "We do not knowingly collect data from children under 16",
            "If you believe we have such data, contact us for immediate deletion",
            "Parents can contact us to review or delete their child's data"
        ],
        icon: AlertTriangle
    }
];

export default function Privacy() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Privacy Policy" text="Last updated: January 15, 2025. Your privacy matters to us." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-3xl mx-auto prose prose-neutral">
                    <p className="text-neutral-600 lead mb-8">
                        Merit ("we," "our," "us") is committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights.
                    </p>

                    {sections.map((section, i) => (
                        <section key={i} className="mb-12">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center">
                                    <section.icon className="text-brand-600 size-5" aria-hidden="true" />
                                </div>
                                <h2 className="heading-3 text-neutral-900">{section.title}</h2>
                            </div>
                            <ul className="space-y-3 pl-4 list-disc">
                                {section.items.map((item, j) => (
                                    <li key={j} className="text-neutral-600 leading-relaxed">{item}</li>
                                ))}
                            </ul>
                        </section>
                    ))}

                    <div className="card p-6 border-brand-200 bg-brand-50">
                        <h3 className="font-semibold text-neutral-900 mb-3">Contact Us</h3>
                        <p className="text-neutral-600 mb-4">Questions about this policy or your data? Contact our Data Protection Officer:</p>
                        <address className="not-italic text-neutral-700">
                            <div>Email: <a href="mailto:privacy@merit.com" className="text-brand-600 hover:underline">privacy@merit.com</a></div>
                            <div>Mail: Merit Privacy Team, 123 Merit Avenue, San Francisco, CA 94102</div>
                        </address>
                    </div>

                    <p className="text-sm text-neutral-500 mt-8 text-center">
                        This policy may be updated periodically. Continued use of our services constitutes acceptance of changes.
                    </p>
                </div>
            </div>
        </div>
    );
}