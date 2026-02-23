"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/constants";
import Button from "../ui/Button";

export default function HeroSection() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(1);

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, []);

    const prevSlide = () => {
        setDirection(-1);
        setCurrentSlide(
            (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
        );
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 6000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    const slide = HERO_SLIDES[currentSlide];

    return (
        <section className="relative h-screen min-h-[700px] overflow-hidden">
            {/* Background Images */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slide.image})` }}
                    />
                    {/* Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/40 to-navy-950" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full max-w-5xl mx-auto px-4 text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-6"
                    >
                        {/* Gold Label */}
                        <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase border border-gold-500/30 text-gold-400 bg-gold-500/5"
                        >
                            Premium Travel Since 2010
                        </motion.span>

                        {/* Headline */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-cream">
                            <span className="text-gradient-gold">{slide.title}</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="max-w-2xl mx-auto text-base md:text-lg text-cream-200/70 leading-relaxed">
                            {slide.subtitle}
                        </p>

                    </motion.div>
                </AnimatePresence>

                {/* CTAs moved OUTSIDE the animated div to ensure visibility during transitions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 relative z-20">
                    <Button href="/booking" size="lg">
                        Book Now
                    </Button>
                    <Button href="/fleet" variant="secondary" size="lg">
                        Explore Fleet
                    </Button>
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-12 flex items-center gap-3">
                    {HERO_SLIDES.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                setDirection(i > currentSlide ? 1 : -1);
                                setCurrentSlide(i);
                            }}
                            className={`transition-all duration-500 rounded-full ${i === currentSlide
                                ? "w-10 h-2 bg-gold-500"
                                : "w-2 h-2 bg-cream-200/30 hover:bg-cream-200/50"
                                }`}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-cream-200/60 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-300"
                aria-label="Previous slide"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-cream-200/60 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-300"
                aria-label="Next slide"
            >
                <ChevronRight size={20} />
            </button>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950 to-transparent" />
        </section>
    );
}
