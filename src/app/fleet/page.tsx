"use client";

import { useState } from "react";
import { VEHICLES } from "@/lib/constants";
import VehicleCard from "@/components/ui/VehicleCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { Filter } from "lucide-react";
import { motion } from "framer-motion";

type FilterCategory = "all" | "standard" | "luxury";

export default function FleetPage() {
    const [filter, setFilter] = useState<FilterCategory>("all");

    const filteredVehicles = VEHICLES.filter(
        (vehicle) => filter === "all" || vehicle.category === filter
    );

    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950">
            {/* Header Section */}
            <section className="relative pt-12 pb-8 border-b border-navy-700/30">
                <div className="absolute inset-0 bg-gradient-to-b from-navy-900/50 to-navy-950 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                    <SectionHeader
                        subtitle="Our Collection"
                        title="The Premium Fleet"
                        description="Experience unparalleled comfort and safety with our meticulously maintained vehicles. Perfect for local travel, outstation trips, and corporate needs."
                    />
                </div>
            </section>

            {/* Filter Section */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-2 text-cream-200/60">
                        <Filter size={18} />
                        <span className="text-sm font-medium uppercase tracking-wider">Filter by Class</span>
                    </div>
                    <div className="flex p-1 bg-navy-900/50 rounded-full border border-navy-700/50 backdrop-blur-sm relative">
                        {/* Selected Background Indicator */}
                        <motion.div
                            layoutId="activeFilter"
                            className="absolute inset-y-1 bg-gold-500 rounded-full"
                            initial={false}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            style={{
                                width: filter === "all" ? "33.33%" : filter === "standard" ? "33.33%" : "33.33%",
                                left: filter === "all" ? "4px" : filter === "standard" ? "calc(33.33% + 2px)" : "calc(66.66% - 4px)"
                            }}
                        />

                        <button
                            onClick={() => setFilter("all")}
                            className={`relative z-10 flex-1 px-6 py-2 text-sm font-semibold rounded-full transition-colors ${
                                filter === "all" ? "text-navy-950" : "text-cream hover:text-gold-400"
                            }`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter("standard")}
                            className={`relative z-10 flex-1 px-6 py-2 text-sm font-semibold rounded-full transition-colors ${
                                filter === "standard" ? "text-navy-950" : "text-cream hover:text-gold-400"
                            }`}
                        >
                            Standard
                        </button>
                        <button
                            onClick={() => setFilter("luxury")}
                            className={`relative z-10 flex-1 px-6 py-2 text-sm font-semibold rounded-full transition-colors ${
                                filter === "luxury" ? "text-navy-950" : "text-cream hover:text-gold-400"
                            }`}
                        >
                            Luxury
                        </button>
                    </div>
                </div>

                {/* Grid */}
                {filteredVehicles.length > 0 ? (
                    <motion.div 
                        layout 
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filteredVehicles.map((vehicle, index) => (
                            <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
                        ))}
                    </motion.div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <p className="text-cream-200/60 text-lg mb-4">No vehicles found for this category.</p>
                        <button 
                            onClick={() => setFilter("all")}
                            className="px-6 py-2 bg-navy-800 text-cream rounded-full hover:bg-navy-700 transition"
                        >
                            View All Vehicles
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}
