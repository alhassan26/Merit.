'use client'
import PageTitle from "@/components/PageTitle";
import { Truck, Globe, Clock, ShieldCheck, MapPin, CreditCard } from "lucide-react";

const shippingInfo = [
    { title: "Standard Shipping", description: "5-7 business days", price: "Free on orders $50+", icon: Truck },
    { title: "Express Shipping", description: "2-3 business days", price: "$9.99", icon: Clock },
    { title: "Next Day Delivery", description: "1 business day", price: "$19.99", icon: Truck },
    { title: "International", description: "7-21 business days", price: "Varies by country", icon: Globe },
];

const faqs = [
    { q: "Which countries do you ship to?", a: "We ship to over 100 countries worldwide. Check if we ship to your country at checkout." },
    { q: "How are shipping costs calculated?", a: "Shipping is free on orders over $50. For orders under $50, standard shipping is $5.99. Express and next-day options have fixed rates." },
    { q: "Can I change my shipping address after ordering?", a: "You can update your address within 1 hour of placing your order. After that, contact support immediately." },
    { q: "What if my package is lost or damaged?", a: "All orders are insured. Contact us within 48 hours of delivery for damaged items, or 7 days for missing packages." },
];

export default function Shipping() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Shipping Information" text="Fast, reliable delivery to your door. Free standard shipping on orders over $50." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-4xl mx-auto space-y-16">
                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Shipping Options</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {shippingInfo.map((item, i) => (
                                <article key={i} className="card p-6 border border-neutral-200 hover:border-brand-200 transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center">
                                            <item.icon className="text-brand-600 size-6" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-1">{item.title}</h3>
                                            <p className="text-neutral-600 text-sm mb-2">{item.description}</p>
                                            <p className="font-semibold text-brand-600">{item.price}</p>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Delivery Times</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="card p-6 text-center">
                                <div className="text-4xl font-bold text-brand-600 mb-2">1hr</div>
                                <div className="text-neutral-600">Order Processing</div>
                            </div>
                            <div className="card p-6 text-center">
                                <div className="text-4xl font-bold text-brand-600 mb-2">24hr</div>
                                <div className="text-neutral-600">Shipped from Warehouse</div>
                            </div>
                            <div className="card p-6 text-center">
                                <div className="text-4xl font-bold text-brand-600 mb-2">5-7</div>
                                <div className="text-neutral-600">Business Days Delivery</div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">International Shipping</h2>
                        <div className="card p-6 md:p-8">
                            <p className="text-neutral-600 mb-6">We ship to over 100 countries. Duties and taxes may apply depending on your country's regulations and are the responsibility of the recipient.</p>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="font-semibold text-neutral-900 mb-3">Estimated Delivery</h3>
                                    <ul className="space-y-2 text-neutral-600">
                                        <li>• Canada, Mexico: 7-10 business days</li>
                                        <li>• Europe: 10-14 business days</li>
                                        <li>• Asia Pacific: 12-18 business days</li>
                                        <li>• Rest of World: 14-21 business days</li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900 mb-3">Important Notes</h3>
                                    <ul className="space-y-2 text-neutral-600">
                                        <li>• Customs fees vary by country</li>
                                        <li>• Tracking available for all shipments</li>
                                        <li>• Express options available to select countries</li>
                                        <li>• Restricted items may not ship internationally</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Shipping FAQ</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => (
                                <details key={i} className="group card p-6">
                                    <summary className="flex items-center justify-between cursor-pointer list-none font-medium text-neutral-900">
                                        {faq.q}
                                        <ShieldCheck className="text-brand-500 size-5 group-open:rotate-180 transition-transform" aria-hidden="true" />
                                    </summary>
                                    <p className="mt-4 text-neutral-600 leading-relaxed">{faq.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}