"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    icon: LucideIcon;
    value: string;
    suffix?: string;
    label: string;
    index: number;
}

function AnimatedCounter({ target, suffix }: { target: string; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });
    const [display, setDisplay] = useState("0");

    useEffect(() => {
        if (!isInView) return;

        // If target contains a dot (e.g., "5.0"), handle decimals
        const isDecimal = target.includes(".");
        const numericTarget = parseFloat(target);
        const duration = 1500;
        const steps = 40;
        const stepDuration = duration / steps;
        let step = 0;

        const interval = setInterval(() => {
            step++;
            const progress = step / steps;
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = numericTarget * eased;
            setDisplay(isDecimal ? current.toFixed(1) : Math.round(current).toString());

            if (step >= steps) {
                setDisplay(target);
                clearInterval(interval);
            }
        }, stepDuration);

        return () => clearInterval(interval);
    }, [isInView, target]);

    return (
        <span ref={ref}>
            {display}
            {suffix && <span>{suffix}</span>}
        </span>
    );
}

export default function StatCard({ icon: Icon, value, suffix, label, index }: StatCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex flex-col items-center text-center p-6 md:p-8 rounded-2xl glass gold-border gold-border-hover transition-all duration-500 hover:gold-glow"
        >
            <div className="mb-4 p-3 rounded-xl bg-gold-500/10 text-gold-500 group-hover:bg-gold-500/20 transition-colors duration-300">
                <Icon size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-cream mb-1 font-playfair">
                <AnimatedCounter target={value} suffix={suffix} />
            </h3>
            <p className="text-sm text-cream-200/60 tracking-wide uppercase">{label}</p>
        </motion.div>
    );
}
