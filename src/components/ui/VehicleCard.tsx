"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Briefcase, ArrowRight } from "lucide-react";
import Button from "./Button";
import type { Vehicle } from "@/lib/constants";

interface VehicleCardProps {
    vehicle: Vehicle;
    index: number;
}

export default function VehicleCard({ vehicle, index }: VehicleCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden glass gold-border gold-border-hover transition-all duration-500 hover:gold-glow"
        >
            {/* Image */}
            <div className="relative h-48 md:h-56 overflow-hidden">
                <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                <span
                    className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${vehicle.category === "luxury"
                            ? "bg-gold-500 text-navy-950"
                            : "bg-navy-700/80 text-cream-200"
                        }`}
                >
                    {vehicle.category}
                </span>
            </div>

            {/* Content */}
            <div className="p-5 md:p-6">
                <h3 className="text-xl font-bold text-cream mb-2 font-playfair group-hover:text-gold-400 transition-colors">
                    {vehicle.name}
                </h3>

                <div className="flex items-center gap-4 mb-4 text-sm text-cream-200/60">
                    <span className="flex items-center gap-1">
                        <Users size={14} />
                        {vehicle.seats} Seats
                    </span>
                    <span className="flex items-center gap-1">
                        <Briefcase size={14} />
                        {vehicle.luggage} Bags
                    </span>
                </div>

                <div className="flex items-center justify-between mb-4 py-3 border-t border-b border-navy-700/50">
                    <div>
                        <p className="text-xs text-cream-200/50 uppercase tracking-wide">Local (8hr/80km)</p>
                        <p className="text-lg font-bold text-gold-400">₹{vehicle.localPrice.toLocaleString("en-IN")}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-cream-200/50 uppercase tracking-wide">Outstation</p>
                        <p className="text-lg font-bold text-gold-400">₹{vehicle.outstationPrice}/km</p>
                    </div>
                </div>

                <Button href={`/fleet/${vehicle.id}`} variant="secondary" size="sm" className="w-full">
                    Book Now <ArrowRight size={16} />
                </Button>
            </div>
        </motion.div>
    );
}
