'use client'
import { useSession } from "next-auth/react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Check, Crown, Shield, Sparkles, Truck, RotateCcw, Star, Heart } from "lucide-react"
import PageTitle from "@/components/PageTitle"
import Link from "next/link"
import toast from "react-hot-toast"

const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

const plans = [
    {
        name: "Normal",
        price: 0,
        period: "/month",
        description: "Perfect for casual shoppers",
        features: [
            { icon: Shield, text: "Secure checkout" },
            { icon: Truck, text: "Free shipping on orders over $50" },
            { icon: RotateCcw, text: "7-day easy returns" },
            { icon: Star, text: "Earn points on every purchase" },
            { icon: Check, text: "Access to public coupons (OFF10, OFF20)", enabled: true },
            { icon: Crown, text: "Member-only coupons (PLUS10)", enabled: false },
            { icon: Sparkles, text: "Priority support", enabled: false },
            { icon: Heart, text: "Early access to sales", enabled: false },
        ],
        cta: "Continue Free",
        popular: false,
    },
    {
        name: "Plus",
        price: 9.99,
        period: "/month",
        description: "For power shoppers who want more",
        features: [
            { icon: Shield, text: "Secure checkout" },
            { icon: Truck, text: "Free shipping on ALL orders" },
            { icon: RotateCcw, text: "30-day easy returns" },
            { icon: Star, text: "2× points on every purchase" },
            { icon: Check, text: "Access to public coupons (OFF10, OFF20)", enabled: true },
            { icon: Crown, text: "Member-only coupons (PLUS10)", enabled: true },
            { icon: Sparkles, text: "Priority support", enabled: true },
            { icon: Heart, text: "Early access to sales & drops", enabled: true },
        ],
        cta: "Upgrade to Plus",
        popular: true,
    },
]

export default function PricingPage() {
    const { data: session, status, update } = useSession()
    const router = useRouter()
    const [upgrading, setUpgrading] = useState(false)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    const handleUpgrade = async (planName) => {
        if (!session?.user) return
        setUpgrading(true)
        try {
            const res = await fetch(`/api/users/${session.user.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    isPlus: planName === 'Plus',
                }),
            })
            const data = await res.json()
            if (!data.success) throw new Error(data.error || 'Failed to update membership')
            await update()
            toast.success(`Welcome to ${planName}!`)
            router.push('/account')
        } catch (error) {
            toast.error(error.message || 'Failed to upgrade')
        } finally {
            setUpgrading(false)
        }
    }

    if (status === 'loading') return <div className="flex min-h-[60vh] items-center justify-center">Loading...</div>

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="container max-w-5xl mx-auto">
                <PageTitle
                    heading="Choose Your Plan"
                    text="Start free or unlock Plus for exclusive perks, better returns, and priority support."
                />

                <div className="grid md:grid-cols-2 gap-8 mt-10">
                    {plans.map((plan, i) => (
                        <div
                            key={i}
                            className={`relative flex flex-col rounded-2xl border transition-shadow hover:shadow-lg ${
                                plan.popular
                                    ? 'border-brand-500 bg-brand-50 shadow-lg ring-2 ring-brand-500/20'
                                    : 'border-neutral-200 bg-white'
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 text-xs font-semibold text-white bg-brand-600 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <div className="flex flex-col items-center p-8">
                                <h3 className="text-2xl font-semibold text-neutral-900">{plan.name}</h3>
                                <p className="text-neutral-500 mt-1 text-sm">{plan.description}</p>

                                <div className="mt-6 flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-neutral-900">{currency}{plan.price.toFixed(2)}</span>
                                    <span className="text-neutral-500">{plan.period}</span>
                                </div>

                                <div className="w-full mt-8 space-y-3">
                                    {plan.features.map((feature, fi) => (
                                        <div
                                            key={fi}
                                            className={`flex items-center gap-3 text-sm ${
                                                feature.enabled ? 'text-neutral-700' : 'text-neutral-400 line-through'
                                            }`}
                                        >
                                            <div
                                                className={`flex-shrink-0 w-5 h-5 rounded flex items-center justify-center ${
                                                    feature.enabled ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-400'
                                                }`}
                                            >
                                                {feature.enabled ? (
                                                    <Check size={14} />
                                                ) : (
                                                    <feature.icon size={14} strokeWidth={2} />
                                                )}
                                            </div>
                                            <span>{feature.text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 pt-0 border-t border-neutral-200">
                                {session?.user?.isPlus && plan.name === 'Plus' ? (
                                    <div className="text-center text-green-700 text-sm font-medium py-3 bg-green-50 rounded-lg">
                                        ✓ Current plan
                                    </div>
                                ) : !session?.user?.isPlus && plan.name === 'Normal' ? (
                                    <div className="text-center text-neutral-600 text-sm font-medium py-3 bg-neutral-50 rounded-lg">
                                        ✓ Current plan
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => handleUpgrade(plan.name)}
                                        disabled={upgrading}
                                        className={`w-full py-3 rounded-lg font-medium transition ${
                                            plan.popular
                                                ? 'bg-brand-600 text-white hover:bg-brand-700'
                                                : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                                    >
                                        {upgrading ? 'Upgrading...' : plan.cta}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ / Details */}
                <div className="mt-16">
                    <h2 className="text-xl font-semibold text-neutral-900 mb-6 text-center">Frequently Asked Questions</h2>
                    <div className="max-w-3xl mx-auto space-y-4">
                        <details className="group border border-neutral-200 rounded-lg p-5 bg-white">
                            <summary className="flex items-center justify-between cursor-pointer font-medium text-neutral-900">
                                What happens if I cancel my Plus membership?
                                <span className="text-brand-600">+</span>
                            </summary>
                            <p className="mt-3 text-neutral-600">You'll keep Plus benefits until the end of your billing period, then revert to the Normal plan. No partial refunds.</p>
                        </details>
                        <details className="group border border-neutral-200 rounded-lg p-5 bg-white">
                            <summary className="flex items-center justify-between cursor-pointer font-medium text-neutral-900">
                                Can I try Plus before committing?
                                <span className="text-brand-600">+</span>
                            </summary>
                            <p className="mt-3 text-neutral-600">Yes — you can upgrade any time. Your first payment is charged immediately, and you can cancel before the next cycle.</p>
                        </details>
                        <details className="group border border-neutral-200 rounded-lg p-5 bg-white">
                            <summary className="flex items-center justify-between cursor-pointer font-medium text-neutral-900">
                                Are member coupons (PLUS10) stackable?
                                <span className="text-brand-600">+</span>
                            </summary>
                            <p className="mt-3 text-neutral-600">Member coupons can be combined with public coupons where the cart logic allows. See checkout for final price.</p>
                        </details>
                        <details className="group border border-neutral-200 rounded-lg p-5 bg-white">
                            <summary className="flex items-center justify-between cursor-pointer font-medium text-neutral-900">
                                Do sellers need a Plus membership?
                                <span className="text-brand-600">+</span>
                            </summary>
                            <p className="mt-3 text-neutral-600">No — seller accounts are completely separate. Plus is a buyer membership for shopper perks.</p>
                        </details>
                    </div>
                </div>
            </div>
        </div>
    )
}