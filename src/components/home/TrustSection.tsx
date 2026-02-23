"use client";

import { TRUST_STATS } from "@/lib/constants";
import StatCard from "../ui/StatCard";

export default function TrustSection() {
    return (
        <section className="relative section-padding bg-gradient-navy">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {TRUST_STATS.map((stat, i) => (
                        <StatCard
                            key={stat.label}
                            icon={stat.icon}
                            value={stat.value}
                            suffix={stat.suffix}
                            label={stat.label}
                            index={i}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
