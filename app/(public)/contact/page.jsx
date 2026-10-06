'use client'
import PageTitle from "@/components/PageTitle";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen">
            <div className="container py-8 md:py-16 lg:py-20">
                <PageTitle heading="Contact Us" text="We'd love to hear from you. Reach out and we'll respond within 24 hours." />
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                    <div className="lg:col-span-5">
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center">
                                    <Mail className="text-brand-600 size-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900">Email Us</h3>
                                    <p className="text-neutral-600">support@merit.com</p>
                                    <p className="text-neutral-500 text-sm">We respond within 24 hours</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center">
                                    <Phone className="text-brand-600 size-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900">Call Us</h3>
                                    <p className="text-neutral-600">+1 (800) 555-0123</p>
                                    <p className="text-neutral-500 text-sm">Mon-Fri, 9am-6pm EST</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center">
                                    <MapPin className="text-brand-600 size-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900">Visit Us</h3>
                                    <p className="text-neutral-600">123 Merit Avenue</p>
                                    <p className="text-neutral-500 text-sm">San Francisco, CA 94102</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="card p-6 md:p-8" noValidate>
                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label htmlFor="name" className="label">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="input"
                                        required
                                        autoComplete="name"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="label">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        className="input"
                                        required
                                        autoComplete="email"
                                        placeholder="Enter your email address"
                                    />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label htmlFor="subject" className="label">Subject</label>
                                <select
                                    id="subject"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                    className="input"
                                    required
                                >
                                    <option value="">Select a topic</option>
                                    <option value="general">General Inquiry</option>
                                    <option value="order">Order Support</option>
                                    <option value="return">Returns & Exchanges</option>
                                    <option value="seller">Seller Account</option>
                                    <option value="technical">Technical Issue</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="mb-8">
                                <label htmlFor="message" className="label">Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    className="input resize-none"
                                    required
                                    placeholder="How can we help you?"
                                />
                            </div>
                            <button type="submit" className="btn btn-primary btn-lg inline-flex items-center gap-2">
                                <Send size={18} aria-hidden="true" />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}