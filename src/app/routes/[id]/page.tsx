import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import { MapPin, Clock, CheckCircle2, ChevronLeft, Map, CalendarRange } from "lucide-react";

export function generateStaticParams() {
    return ROUTES.map((route) => ({
        id: route.id,
    }));
}

export default function RouteDetailPage({ params }: { params: { id: string } }) {
    const route = ROUTES.find((r) => r.id === params.id);

    if (!route) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950">
            {/* Context/Back Navigation */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 mb-6">
                <Link
                    href="/routes"
                    className="inline-flex items-center text-sm font-medium text-cream-200/60 hover:text-gold-400 transition-colors"
                >
                    <ChevronLeft size={16} className="mr-1" /> Back to Routes
                </Link>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6">
                {/* Hero section for route */}
                <div className="relative w-full h-64 md:h-96 rounded-3xl overflow-hidden glass gold-border mb-12">
                    <Image
                        src={route.image}
                        alt={`${route.from} to ${route.to}`}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                    <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-cream">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-500/20 text-gold-400 border border-gold-500/30 backdrop-blur-md">
                                Popular Route
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold font-playfair group-hover:text-gold-300 transition-colors">
                            {route.from} to {route.to}
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Left Column - Details */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gradient-gold font-playfair mb-4">
                                About This Journey
                            </h2>
                            <p className="text-lg text-cream-200/80 leading-relaxed">
                                {route.description}
                            </p>
                        </div>

                        {/* Fast Facts */}
                        <div className="grid grid-cols-2 gap-4 py-8 border-y border-navy-700/50">
                            <div className="flex items-center p-4 rounded-xl bg-navy-900/40 border border-navy-800">
                                <MapPin className="text-gold-500 mr-4 flex-shrink-0" size={24} />
                                <div>
                                    <p className="text-xs text-cream-200/50 uppercase tracking-wider font-semibold">Total Distance</p>
                                    <p className="text-lg text-cream font-bold">{route.distance}</p>
                                </div>
                            </div>
                            <div className="flex items-center p-4 rounded-xl bg-navy-900/40 border border-navy-800">
                                <Clock className="text-gold-500 mr-4 flex-shrink-0" size={24} />
                                <div>
                                    <p className="text-xs text-cream-200/50 uppercase tracking-wider font-semibold">Est. Duration</p>
                                    <p className="text-lg text-cream font-bold">{route.duration}</p>
                                </div>
                            </div>
                        </div>

                        {/* Highlights */}
                        <div>
                            <h3 className="text-2xl font-bold text-cream font-playfair mb-6 flex items-center gap-3">
                                <Map className="text-gold-500" /> Key Highlights
                            </h3>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
                                {route.highlights.map((highlight, i) => (
                                    <li key={i} className="flex items-start text-cream-200/90 bg-navy-900/20 p-4 rounded-lg border border-navy-800/50">
                                        <CheckCircle2 size={20} className="text-gold-500 mr-3 mt-0.5 flex-shrink-0" />
                                        <span className="font-medium text-cream">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Column - Booking Card */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-navy-900/50 rounded-2xl p-6 md:p-8 gold-border backdrop-blur-sm">
                            <h3 className="text-xl font-bold text-cream font-playfair mb-2">Trip Estimate</h3>
                            <p className="text-sm text-cream-200/60 mb-6 pb-6 border-b border-navy-700/50">
                                Estimated cost for a standard sedan (4 seater)
                            </p>

                            <div className="mb-8">
                                <p className="text-xs text-cream-200/50 uppercase tracking-wider mb-1">Starting From</p>
                                <p className="text-4xl font-bold text-gold-400">
                                    ₹{route.price.toLocaleString("en-IN")}
                                </p>
                                <p className="text-xs text-cream-200/40 mt-2">
                                    *Toll and parking charges extra. Final price depends on selected vehicle class.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <Button href={`/fleet`} variant="secondary" className="w-full justify-center">
                                    View Fleet Options
                                </Button>
                                <Button href={`/contact`} className="w-full flex justify-center items-center gap-2">
                                    <CalendarRange size={18} /> Book This Journey
                                </Button>
                            </div>

                            <div className="mt-6 pt-6 border-t border-navy-700/50 text-center">
                                <p className="text-sm text-cream-200/60 flex flex-col gap-1">
                                    <span>Need a custom itinerary?</span>
                                    <a href="/contact" className="text-gold-400 hover:text-gold-300 transition-colors font-medium">Contact our travel experts</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
