"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { REVIEWS } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import ReviewCard from "../ui/ReviewCard";

export default function ReviewsSection() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 10);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        el.addEventListener("scroll", checkScroll, { passive: true });
        checkScroll();
        return () => el.removeEventListener("scroll", checkScroll);
    }, []);

    const scroll = (dir: "left" | "right") => {
        const el = scrollRef.current;
        if (!el) return;
        const amount = dir === "left" ? -400 : 400;
        el.scrollBy({ left: amount, behavior: "smooth" });
    };

    return (
        <section className="relative section-padding bg-gradient-navy-reverse overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-end justify-between mb-12">
                    <div className="flex-1">
                        <SectionHeader
                            subtitle="Testimonials"
                            title="What Our Customers Say"
                            align="left"
                        />
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-2 -mt-8">
                        <button
                            onClick={() => scroll("left")}
                            disabled={!canScrollLeft}
                            className={`p-2.5 rounded-full border transition-all duration-300 ${canScrollLeft
                                    ? "border-gold-500/30 text-gold-400 hover:bg-gold-500/10"
                                    : "border-navy-700/30 text-navy-700 cursor-not-allowed"
                                }`}
                            aria-label="Scroll left"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            disabled={!canScrollRight}
                            className={`p-2.5 rounded-full border transition-all duration-300 ${canScrollRight
                                    ? "border-gold-500/30 text-gold-400 hover:bg-gold-500/10"
                                    : "border-navy-700/30 text-navy-700 cursor-not-allowed"
                                }`}
                            aria-label="Scroll right"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Scrollable Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {REVIEWS.map((review, i) => (
                        <ReviewCard key={review.id} review={review} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
