import React from 'react'
import Title from './Title'
import { ourSpecsData } from '@/assets/assets'
import { Truck, RotateCcw, Headphones, ShieldCheck } from 'lucide-react'

const specIcons = {
    'Free Shipping': Truck,
    '7 Days easy Return': RotateCcw,
    '24/7 Customer Support': Headphones,
    'Secure Payment': ShieldCheck,
}

const OurSpecs = () => {
    return (
        <section className="section bg-neutral-50" aria-labelledby="specs-heading">
            <div className="container">
                <Title
                    id="specs-heading"
                    visibleButton={false}
                    title="Why Choose Merit"
                    description="We offer top-tier service and convenience to ensure your shopping experience is smooth, secure and completely hassle-free."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ourSpecsData.map((spec, index) => {
                        const Icon = specIcons[spec.title] || ShieldCheck
                        return (
                            <article
                                key={index}
                                className="card p-6 md:p-8 text-center transition-all duration-normal hover:shadow-lg hover:border-brand-200 group"
                            >
                                <div className="flex items-center justify-center w-14 h-14 mx-auto mb-5 bg-brand-100 rounded-xl text-brand-600 group-hover:scale-110 group-hover:bg-brand-200 transition-all duration-normal">
                                    <Icon size={24} aria-hidden="true" />
                                </div>
                                <h3 className="heading-5 text-neutral-900 mb-2">{spec.title}</h3>
                                <p className="text-neutral-600 text-sm leading-relaxed">{spec.description}</p>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default OurSpecs