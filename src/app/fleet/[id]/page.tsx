import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { VEHICLES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import { Users, Briefcase, CheckCircle2, ChevronLeft, Calendar } from "lucide-react";

export function generateStaticParams() {
    return VEHICLES.map((vehicle) => ({
        id: vehicle.id,
    }));
}

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
    const vehicle = VEHICLES.find((v) => v.id === params.id);

    if (!vehicle) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950">
            {/* Context/Back Navigation */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 mb-6">
                <Link
                    href="/fleet"
                    className="inline-flex items-center text-sm font-medium text-cream-200/60 hover:text-gold-400 transition-colors"
                >
                    <ChevronLeft size={16} className="mr-1" /> Back to Fleet
                </Link>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Left Column - Images */}
                    <div className="space-y-4">
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glass gold-border">
                            <Image
                                src={vehicle.image}
                                alt={vehicle.name}
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute top-4 right-4 px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider bg-navy-950/80 text-cream backdrop-blur-md border border-navy-700">
                                {vehicle.category} Class
                            </div>
                        </div>

                        {/* Gallery / Thumbnails */}
                        {vehicle.images && vehicle.images.length > 1 && (
                            <div className="grid grid-cols-3 gap-4">
                                {vehicle.images.map((img, i) => (
                                    <div key={i} className="relative aspect-video rounded-xl overflow-hidden glass gold-border hover:gold-glow transition-all cursor-pointer">
                                        <Image
                                            src={img}
                                            alt={`${vehicle.name} view ${i + 1}`}
                                            fill
                                            className="object-cover hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column - Details */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-gradient-gold font-playfair mb-4">
                                {vehicle.name}
                            </h1>
                            <p className="text-lg text-cream-200/80 leading-relaxed">
                                {vehicle.description}
                            </p>
                        </div>

                        {/* Specs */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-y border-navy-700/50">
                            <div className="flex flex-col gap-1">
                                <span className="text-cream-200/50 text-xs uppercase tracking-wider font-semibold">Capacity</span>
                                <span className="flex items-center text-cream font-medium">
                                    <Users size={16} className="text-gold-500 mr-2" /> {vehicle.seats} Seats
                                </span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-cream-200/50 text-xs uppercase tracking-wider font-semibold">Luggage</span>
                                <span className="flex items-center text-cream font-medium">
                                    <Briefcase size={16} className="text-gold-500 mr-2" /> {vehicle.luggage} Bags
                                </span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-cream-200/50 text-xs uppercase tracking-wider font-semibold">Air Conditioning</span>
                                <span className="flex items-center text-cream font-medium">
                                    <span className="text-gold-500 mr-2 font-bold">A/C</span> {vehicle.ac ? "Yes" : "No"}
                                </span>
                            </div>
                        </div>

                        {/* Features */}
                        <div>
                            <h3 className="text-xl font-bold text-cream font-playfair mb-4">Features & Amenities</h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                                {vehicle.features.map((feature, i) => (
                                    <li key={i} className="flex items-start text-cream-200/80">
                                        <CheckCircle2 size={18} className="text-gold-500 mr-3 mt-0.5 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Pricing */}
                        <div className="bg-navy-900/50 rounded-2xl p-6 gold-border">
                            <h3 className="text-lg font-bold text-cream font-playfair mb-4">Tariff Information</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs text-cream-200/50 uppercase tracking-wider mb-1">Local Rental (8hr/80km)</p>
                                    <p className="text-3xl font-bold text-gold-400">₹{vehicle.localPrice.toLocaleString("en-IN")}</p>
                                    <p className="text-xs text-cream-200/40 mt-1">Extra km/hr charges apply</p>
                                </div>
                                <div className="sm:border-l border-navy-700/50 sm:pl-6">
                                    <p className="text-xs text-cream-200/50 uppercase tracking-wider mb-1">Outstation Standard</p>
                                    <p className="text-3xl font-bold text-gold-400">₹{vehicle.outstationPrice}<span className="text-sm text-cream-200/50 font-medium">/km</span></p>
                                    <p className="text-xs text-cream-200/40 mt-1">Min 300km/day billing</p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Button href="/contact" size="lg" className="w-full flex justify-center items-center gap-2">
                                    <Calendar size={18} /> Request Booking
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
