"use client";

import { ROUTES } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import RouteCard from "../ui/RouteCard";
import Button from "../ui/Button";
import { ArrowRight } from "lucide-react";

const FEATURED_ROUTES = ROUTES.slice(0, 6);

export default function RoutesPreviewSection() {
    return (
        <section className="relative section-padding bg-gradient-navy">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    subtitle="Popular Destinations"
                    title="Explore South India"
                    description="Discover our curated routes to the most beautiful destinations in South India."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {FEATURED_ROUTES.map((route, i) => (
                        <RouteCard key={route.id} route={route} index={i} />
                    ))}
                </div>

                <div className="text-center">
                    <Button href="/routes" variant="secondary" size="lg">
                        View All Routes <ArrowRight size={18} />
                    </Button>
                </div>
            </div>
        </section>
    );
}
