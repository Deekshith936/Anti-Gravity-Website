"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { Send, Phone, Mail, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { COMPANY } from "@/lib/constants";
import { motion } from "framer-motion";
import { submitContactForm } from "@/app/actions/contact";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(10, "Please enter a valid phone number"),
    subject: z.string().min(5, "Subject must be at least 5 characters"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);

        try {
            const result = await submitContactForm(data);

            if (result.success) {
                setIsSuccess(true);
                reset();
                setTimeout(() => setIsSuccess(false), 5000);
            } else {
                console.error("Form submission failed:", result.error);
                // In a real app we might want to show a toast error here
            }
        } catch (error) {
            console.error("Form submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950">
            {/* Header */}
            <section className="relative pt-12 pb-16">
                <div className="absolute inset-0 bg-gradient-to-b from-navy-900/50 to-navy-950 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center">
                    <span className="inline-block px-4 py-1.5 mb-6 rounded-full text-xs font-semibold tracking-[0.2em] uppercase border border-gold-500/30 text-gold-400 bg-gold-500/5">
                        Get In Touch
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-playfair text-gradient-gold mb-6">
                        Contact Us
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg text-cream-200/60 leading-relaxed">
                        Have a question about our services, want to request a custom travel itinerary, or need corporate transport solutions? We&apos;re here to help.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">

                    {/* Contact Information (Left Column) */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-navy-900/40 border border-navy-800 rounded-2xl p-8 backdrop-blur-sm h-full gold-border">
                            <h3 className="text-2xl font-bold text-cream font-playfair mb-6">Contact Information</h3>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center text-gold-500 group-hover:bg-gold-500/20 group-hover:scale-110 transition-all duration-300">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-cream-200/50 uppercase tracking-widest font-semibold mb-1">Phone & WhatsApp</p>
                                        <a href={`tel:${COMPANY.phone}`} className="text-lg text-cream font-medium hover:text-gold-400 transition-colors">
                                            {COMPANY.phone}
                                        </a>
                                        <p className="text-xs text-cream-200/40 mt-1">Available 24/7 for bookings</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center text-gold-500 group-hover:bg-gold-500/20 group-hover:scale-110 transition-all duration-300">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-cream-200/50 uppercase tracking-widest font-semibold mb-1">Email</p>
                                        <a href={`mailto:${COMPANY.email}`} className="text-lg text-cream font-medium hover:text-gold-400 transition-colors break-all">
                                            {COMPANY.email}
                                        </a>
                                        <p className="text-xs text-cream-200/40 mt-1">We typically reply within 2 hrs</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center text-gold-500 group-hover:bg-gold-500/20 group-hover:scale-110 transition-all duration-300">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-cream-200/50 uppercase tracking-widest font-semibold mb-1">Office Address</p>
                                        <p className="text-lg text-cream font-medium leading-relaxed">
                                            {COMPANY.address}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-navy-700/50">
                                <h4 className="text-sm font-bold text-cream uppercase tracking-widest mb-4">Business Hours</h4>
                                <ul className="space-y-2 text-sm text-cream-200/70">
                                    <li className="flex justify-between">
                                        <span>Monday - Sunday</span>
                                        <span className="text-gold-400 font-medium">24/7 Service</span>
                                    </li>
                                    <li className="flex justify-between mt-2 pt-2 border-t border-navy-800/50">
                                        <span>Office Consultation</span>
                                        <span>9:00 AM - 6:00 PM</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form (Right Column) */}
                    <div className="lg:col-span-3">
                        <div className="bg-navy-900/20 border border-navy-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
                            <h3 className="text-2xl font-bold text-cream font-playfair mb-6">Send us a Message</h3>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name Field */}
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-cream-200/80">Full Name</label>
                                        <input
                                            {...register("name")}
                                            id="name"
                                            className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                            placeholder="John Doe"
                                        />
                                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                                    </div>

                                    {/* Phone Field */}
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium text-cream-200/80">Phone Number</label>
                                        <input
                                            {...register("phone")}
                                            id="phone"
                                            className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                            placeholder="+91 98765 43210"
                                        />
                                        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-cream-200/80">Email Address</label>
                                    <input
                                        {...register("email")}
                                        id="email"
                                        type="email"
                                        className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                        placeholder="john@example.com"
                                    />
                                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                                </div>

                                {/* Subject Field */}
                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium text-cream-200/80">Subject</label>
                                    <input
                                        {...register("subject")}
                                        id="subject"
                                        className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                        placeholder="Inquiry about Outstation Trip"
                                    />
                                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
                                </div>

                                {/* Message Field */}
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-cream-200/80">Your Message</label>
                                    <textarea
                                        {...register("message")}
                                        id="message"
                                        rows={5}
                                        className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors resize-none"
                                        placeholder="How can we help you plan your journey?"
                                    />
                                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                                </div>

                                {/* Submit Button & Success Message */}
                                <div className="pt-4 flex items-center justify-between">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gold-500 text-navy-950 font-bold hover:bg-gold-400 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <><Loader2 size={18} className="animate-spin" /> Sending...</>
                                        ) : (
                                            <><Send size={18} /> Send Message</>
                                        )}
                                    </button>

                                    {isSuccess && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex items-center gap-2 text-green-400 text-sm font-medium"
                                        >
                                            <CheckCircle2 size={18} />
                                            Message sent successfully!
                                        </motion.div>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </section>
        </main>
    );
}
