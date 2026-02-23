"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";

export default function ServicesSection() {
    return (
        <section className="relative section-padding bg-gradient-navy">
            {/* Subtle Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212,168,83,0.5) 1px, transparent 0)`,
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="relative max-w-7xl mx-auto">
                <SectionHeader
                    subtitle="What We Offer"
                    title="Premium Travel Services"
                    description="Experience excellence in every mile with our comprehensive range of curated travel services."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICES.map((service, i) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="group relative p-8 rounded-2xl glass gold-border gold-border-hover transition-all duration-500 hover:gold-glow hover:-translate-y-1"
                            >
                                <div className="mb-5 p-3.5 w-fit rounded-xl bg-gold-500/10 text-gold-500 group-hover:bg-gold-500/20 group-hover:scale-110 transition-all duration-300">
                                    <Icon size={26} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-lg font-bold text-cream mb-3 font-playfair group-hover:text-gold-400 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-cream-200/50 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
