'use client'
import PageTitle from "@/components/PageTitle";
import { RotateCcw, Truck, ShieldCheck, Clock, CreditCard, Tag } from "lucide-react";

const steps = [
    { number: "01", title: "Start Return", description: "Log in to your account, go to Orders, and click 'Return Item' next to the product." },
    { number: "02", title: "Choose Reason", description: "Select why you're returning (wrong size, damaged, changed mind, etc.)." },
    { number: "03", title: "Print Label", description: "We'll email you a prepaid return shipping label. Print and attach to your package." },
    { number: "04", title: "Drop Off", description: "Take your package to any authorized drop-off location. Keep the receipt." },
    { number: "05", title: "Get Refund", description: "Once we receive and inspect your return, we'll process your refund within 5-7 business days." },
];

const policyItems = [
    { title: "30-Day Return Window", description: "Most items can be returned within 30 days of delivery.", icon: Clock },
    { title: "Free Return Shipping", description: "Prepaid labels for all US returns. International returns may incur a fee.", icon: Truck },
    { title: "Original Condition Required", description: "Items must be unworn, unwashed, with original tags and packaging.", icon: Tag },
    { title: "Refund to Original Payment", description: "Refunds issued to your original payment method within 5-7 business days.", icon: CreditCard },
    { title: "Exchange Available", description: "Want a different size or color? Select 'Exchange' when initiating your return.", icon: RotateCcw },
    { title: "Gift Returns", description: "Received a gift? Use the gift receipt or order number for easy returns.", icon: ShieldCheck },
];

const exceptions = [
    "Final sale items (marked as such on product page)",
    "Swimwear, underwear, and intimate apparel",
    "Personalized or custom-made items",
    "Gift cards and digital products",
    "Items damaged through misuse or wear",
];

export default function Returns() {
    return (
        <div className="min-h-screen">
            <PageTitle heading="Returns & Exchanges" text="Not quite right? No problem. Easy, free returns within 30 days." />
            <div className="container py-8 md:py-16 lg:py-20">
                <div className="max-w-4xl mx-auto space-y-16">
                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">How It Works</h2>
                        <div className="space-y-6">
                            {steps.map((step, i) => (
                                <div key={i} className="flex gap-4 md:gap-6">
                                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 font-bold text-lg">
                                        {step.number}
                                    </div>
                                    <div className="pt-1">
                                        <h3 className="font-semibold text-neutral-900">{step.title}</h3>
                                        <p className="text-neutral-600">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Our Return Policy</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {policyItems.map((item, i) => (
                                <article key={i} className="card p-6">
                                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-4">
                                        <item.icon className="text-brand-600 size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-semibold text-neutral-900 mb-2">{item.title}</h3>
                                    <p className="text-neutral-600 text-sm">{item.description}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Exceptions</h2>
                        <div className="card p-6 md:p-8">
                            <p className="text-neutral-600 mb-4">The following items cannot be returned for hygiene and safety reasons:</p>
                            <ul className="space-y-2 text-neutral-700">
                                {exceptions.map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <ShieldCheck className="text-error size-5 flex-shrink-0" aria-hidden="true" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="heading-3 text-neutral-900 mb-8">Start a Return</h2>
                        <div className="card p-6 md:p-8 text-center">
                            <p className="text-neutral-600 mb-6">Have your order number and email ready.</p>
                            <a href="/orders" className="btn btn-primary btn-lg inline-flex items-center gap-2">
                                <RotateCcw size={18} aria-hidden="true" />
                                Start Return
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}