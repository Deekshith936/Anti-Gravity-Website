"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import AnimatedSection from "../ui/AnimatedSection";
import Button from "../ui/Button";

const HIGHLIGHTS = [
    "15+ years of trusted excellence in Bangalore",
    "Professionally trained & verified drivers",
    "Comprehensive fleet from sedans to luxury coaches",
    "24/7 customer support & roadside assistance",
];

export default function AboutSection() {
    return (
        <section className="relative section-padding bg-gradient-navy-reverse overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Image */}
                    <AnimatedSection direction="left">
                        <div className="relative">
                            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden gold-border">
                                <Image
                                    src="/images/about.jpg"
                                    alt="Nayana Tours premium fleet"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
                            </div>
                            {/* Floating Badge */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="absolute -bottom-6 -right-4 md:right-6 px-6 py-4 rounded-xl glass gold-border text-center animate-float"
                            >
                                <p className="text-3xl font-bold text-gold-500 font-playfair">
                                    15+
                                </p>
                                <p className="text-xs text-cream-200/60 uppercase tracking-wide">
                                    Years of Trust
                                </p>
                            </motion.div>
                        </div>
                    </AnimatedSection>

                    {/* Content */}
                    <AnimatedSection direction="right">
                        <SectionHeader
                            subtitle="Our Story"
                            title="A Legacy of Premium Travel"
                            align="left"
                        />
                        <p className="text-cream-200/60 leading-relaxed mb-6 -mt-8">
                            Founded in Bangalore, Nayana Tours and Travels has been
                            redefining premium cab services across South India for over 15
                            years. What started as a small operation with a single vehicle
                            has grown into a trusted name serving thousands of families,
                            corporates, and travelers.
                        </p>
                        <p className="text-cream-200/60 leading-relaxed mb-8">
                            Our mission is simple — to make every journey safe, comfortable,
                            and memorable. We combine modern fleet management with
                            old-fashioned hospitality to deliver an experience that&apos;s
                            truly exceptional.
                        </p>

                        <ul className="space-y-3 mb-8">
                            {HIGHLIGHTS.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={18}
                                        className="text-gold-500 mt-0.5 flex-shrink-0"
                                    />
                                    <span className="text-sm text-cream-200/70">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <Button href="/contact" variant="secondary">
                            Learn More About Us
                        </Button>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
