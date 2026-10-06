'use client'
import PageTitle from "@/components/PageTitle";
import { FileText, ShieldCheck, Gavel, CreditCard, Truck, RotateCcw } from "lucide-react";

const sections = [
    {
        title: "Acceptance of Terms",
        content: `By accessing or using Merit's website, mobile app, or services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, please do not use our Services. We may update these Terms at any time; continued use constitutes acceptance.`
    },
    {
        title: "Eligibility",
        content: `You must be at least 16 years old to use our Services. By using our Services, you represent and warrant that you meet this requirement and have the legal capacity to enter into these Terms.`
    },
    {
        title: "Accounts",
        content: `You may create an account to access certain features. You are responsible for maintaining the confidentiality of your credentials and all activity under your account. Notify us immediately of any unauthorized use. We reserve the right to suspend or terminate accounts that violate these Terms.`
    },
    {
        title: "Purchases and Payments",
        content: `All purchases are subject to availability and price confirmation. Prices are in USD unless otherwise stated. We accept major credit cards, PayPal, and other payment methods shown at checkout. Payment is processed by our payment partners; we do not store full card details.`
    },
    {
        title: "Shipping and Delivery",
        content: `Shipping times are estimates only. Risk of loss transfers to you upon delivery. We are not liable for delays caused by carriers, customs, or force majeure events. See our Shipping Policy for details.`
    },
    {
        title: "Returns and Refunds",
        content: `Most items may be returned within 30 days of delivery for a full refund. Items must be in original condition with tags attached. Final sale items, personalized products, and certain categories are non-returnable. Refunds are issued to the original payment method. See our Returns Policy.`
    },
    {
        title: "Seller Terms",
        content: `If you sell on Merit, you agree to our Seller Agreement. You are responsible for accurate listings, timely fulfillment, and compliance with all laws. We take a commission on each sale as outlined in the Seller Agreement.`
    },
    {
        title: "Intellectual Property",
        content: `All content on our Services (text, graphics, logos, images, software) is owned by Merit or our licensors and protected by copyright, trademark, and other laws. You may not reproduce, distribute, or create derivative works without permission.`
    },
    {
        title: "User Content",
        content: `You retain ownership of content you submit (reviews, photos, messages). By submitting, you grant us a worldwide, royalty-free license to use, display, and distribute your content in connection with our Services. You represent you have all necessary rights.`
    },
    {
        title: "Prohibited Conduct",
        content: `You may not: violate any law; infringe intellectual property; transmit malware; interfere with our Services; scrape or harvest data; impersonate others; engage in fraud; or post harmful, illegal, or offensive content.`
    },
    {
        title: "Disclaimers",
        content: `OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT WARRANT UNINTERRUPTED, ERROR-FREE, OR SECURE ACCESS. PRODUCT DESCRIPTIONS AND IMAGES ARE FOR ILLUSTRATION ONLY.`
    },
    {
        title: "Limitation of Liability",
        content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, MERIT SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR LOSS OF PROFITS, DATA, OR GOODWILL. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID IN THE 12 MONTHS PRECEDING THE CLAIM.`
    },
    {
        title: "Indemnification",
        content: `You agree to indemnify and hold Merit harmless from any claims, damages, or expenses arising from your use of the Services, violation of these Terms, or infringement of any third-party rights.`
    },
    {
        title: "Governing Law and Disputes",
        content: `These Terms are governed by the laws of the State of California, USA. Disputes will be resolved through binding arbitration in San Francisco, CA, except for small claims court actions. You waive the right to class actions.`
    },
    {
        title: "Changes and Termination",
        content: `We may modify, suspend, or discontinue any part of our Services at any time. We may terminate your access for violations of these Terms. Provisions that should survive termination will survive (e.g., IP rights, disclaimers, liability limits).`
    },
    {
        title: "Contact",
        content: `Questions about these Terms? Contact us at legal@merit.com or Merit Legal, 123 Merit Avenue, San Francisco, CA 94102.`
    }
];

export default function Terms() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Terms of Service" text="Last updated: January 15, 2025. Please read carefully." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-3xl mx-auto prose prose-neutral">
                    {sections.map((section, i) => (
                        <section key={i} className="mb-10">
                            <h2 className="heading-3 text-neutral-900 mb-4">{section.title}</h2>
                            <p className="text-neutral-600 leading-relaxed">{section.content}</p>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}