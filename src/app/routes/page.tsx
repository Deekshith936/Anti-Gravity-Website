"use client";

import { ROUTES } from "@/lib/constants";
import RouteCard from "@/components/ui/RouteCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { motion } from "framer-motion";

export default function RoutesPage() {
    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950">
            {/* Header Section */}
            <section className="relative pt-12 pb-8 border-b border-navy-700/30">
                <div className="absolute inset-0 bg-gradient-to-b from-navy-900/50 to-navy-950 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                    <SectionHeader
                        subtitle="Destinations"
                        title="Explore South India"
                        description="From serene hill stations to historic temple towns, discover our handpicked travel routes. Every journey is crafted to provide a memorable experience."
                    />
                </div>
            </section>

            {/* Grid Section */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 lg:py-16">
                <motion.div
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {ROUTES.map((route, index) => (
                        <div key={route.id} className="h-full">
                            <RouteCard route={route} index={index} />
                        </div>
                    ))}
                </motion.div>
            </section>
        </main>
    );
}
