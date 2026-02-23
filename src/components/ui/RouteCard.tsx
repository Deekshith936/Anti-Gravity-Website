"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import type { Route } from "@/lib/constants";

interface RouteCardProps {
    route: Route;
    index: number;
}

export default function RouteCard({ route, index }: RouteCardProps) {
    return (
        <motion.a
            href={`/routes/${route.id}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative block rounded-2xl overflow-hidden glass gold-border gold-border-hover transition-all duration-500 hover:gold-glow cursor-pointer"
        >
            {/* Image */}
            <div className="relative h-52 md:h-60 overflow-hidden">
                <Image
                    src={route.image}
                    alt={`${route.from} to ${route.to}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />

                {/* Distance Badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full glass text-xs font-semibold text-gold-400">
                    <span className="flex items-center gap-1">
                        <MapPin size={12} /> {route.distance}
                    </span>
                </div>

                {/* Destination Name */}
                <div className="absolute bottom-4 left-5 right-5">
                    <p className="text-xs text-gold-400 font-medium mb-1">{route.from} →</p>
                    <h3 className="text-2xl font-bold text-cream font-playfair group-hover:text-gold-300 transition-colors">
                        {route.name}
                    </h3>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                    <span className="flex items-center gap-1.5 text-sm text-cream-200/60">
                        <Clock size={14} /> {route.duration}
                    </span>
                    <span className="text-lg font-bold text-gold-400">
                        From ₹{route.price.toLocaleString("en-IN")}
                    </span>
                </div>

                <p className="text-sm text-cream-200/50 line-clamp-2 mb-4">{route.description}</p>

                <div className="flex items-center gap-1 text-gold-500 text-sm font-medium group-hover:gap-2 transition-all">
                    Explore Route <ArrowRight size={14} />
                </div>
            </div>
        </motion.a>
    );
}
