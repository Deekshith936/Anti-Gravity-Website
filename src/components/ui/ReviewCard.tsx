"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import type { Review } from "@/lib/constants";

interface ReviewCardProps {
    review: Review;
    index: number;
}

export default function ReviewCard({ review, index }: ReviewCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex-shrink-0 w-[340px] md:w-[380px] p-6 rounded-2xl glass gold-border transition-all duration-500 hover:gold-glow"
        >
            {/* Quote Icon */}
            <Quote size={24} className="text-gold-500/30 mb-3" />

            {/* Review Text */}
            <p className="text-sm md:text-base text-cream-200/80 leading-relaxed mb-5 line-clamp-3">
                &ldquo;{review.text}&rdquo;
            </p>

            {/* Stars */}
            <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-gold-500 text-gold-500" />
                ))}
            </div>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-navy-700/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-navy-950 text-sm font-bold">
                    {review.avatar}
                </div>
                <div>
                    <p className="text-sm font-semibold text-cream">{review.name}</p>
                    <p className="text-xs text-cream-200/50">
                        {review.trip} • {review.date}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
