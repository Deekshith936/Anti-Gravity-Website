"use client";

import { VEHICLES } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import VehicleCard from "../ui/VehicleCard";
import Button from "../ui/Button";
import { ArrowRight } from "lucide-react";

export default function FleetPreviewSection() {
    return (
        <section className="relative section-padding bg-gradient-navy-reverse">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    subtitle="Our Fleet"
                    title="Travel in Style & Comfort"
                    description="Choose from our meticulously maintained fleet — from efficient sedans to spacious coaches."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {VEHICLES.map((vehicle, i) => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} index={i} />
                    ))}
                </div>

                <div className="text-center">
                    <Button href="/fleet" variant="secondary" size="lg">
                        View Complete Fleet <ArrowRight size={18} />
                    </Button>
                </div>
            </div>
        </section>
    );
}
