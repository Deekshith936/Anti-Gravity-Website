"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import { COMPANY } from "@/lib/constants";

export default function CTASection() {
    return (
        <section className="relative section-padding overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 via-navy-800 to-navy-950" />

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px]" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px]" />

            {/* Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212,168,83,0.8) 1px, transparent 0)`,
                    backgroundSize: "32px 32px",
                }}
            />

            <div className="relative max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="space-y-6"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase border border-gold-500/30 text-gold-400 bg-gold-500/5">
                        Ready to Travel?
                    </span>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight">
                        Start Your Premium{" "}
                        <span className="text-gradient-gold">Journey Today</span>
                    </h2>

                    <p className="max-w-xl mx-auto text-cream-200/60 leading-relaxed">
                        Book your next trip with Nayana Tours and experience the difference
                        of premium travel. Available 24/7 for your convenience.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Button href="/booking" size="lg">
                            Book a Vehicle <ArrowRight size={18} />
                        </Button>
                        <Button href="/contact" variant="secondary" size="lg">
                            Contact Us
                        </Button>
                    </div>

                    <div className="pt-4">
                        <a
                            href={`tel:${COMPANY.phone}`}
                            className="inline-flex items-center gap-2 text-sm text-cream-200/40 hover:text-gold-400 transition-colors"
                        >
                            <Phone size={14} />
                            Or call us directly: {COMPANY.phone}
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
