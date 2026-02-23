"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
    subtitle?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    light?: boolean;
}

export default function SectionHeader({
    subtitle,
    title,
    description,
    align = "center",
    light = false,
}: SectionHeaderProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"}`}
        >
            {subtitle && (
                <span className="inline-block mb-3 text-sm font-semibold tracking-[0.2em] uppercase text-gold-500">
                    {subtitle}
                </span>
            )}
            <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight ${light ? "text-navy-900" : "text-cream"
                    }`}
            >
                {title}
            </h2>
            <div
                className={`w-16 h-1 bg-gradient-to-r from-gold-500 to-gold-300 rounded-full ${align === "center" ? "mx-auto" : ""
                    } mb-4`}
            />
            {description && (
                <p
                    className={`max-w-2xl text-base md:text-lg leading-relaxed ${light ? "text-navy-700" : "text-cream-200/70"
                        } ${align === "center" ? "mx-auto" : ""}`}
                >
                    {description}
                </p>
            )}
        </motion.div>
    );
}
