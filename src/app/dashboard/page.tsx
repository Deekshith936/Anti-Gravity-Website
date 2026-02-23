import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Calendar, MapPin, Search } from "lucide-react";
import Button from "@/components/ui/Button";

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    const bookings = await prisma.booking.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case "CONFIRMED": return "bg-green-500/10 text-green-400 border-green-500/20";
            case "PENDING": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
            case "CANCELLED": return "bg-red-500/10 text-red-400 border-red-500/20";
            case "COMPLETED": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
            default: return "bg-navy-800 text-cream-200 border-navy-700";
        }
    };

    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950">
            {/* Header section */}
            <section className="bg-navy-900 border-b border-navy-800 pt-8 pb-12">
                <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold font-playfair text-cream mb-2">
                            Welcome back, {session.user.name?.split(' ')[0] || 'User'}
                        </h1>
                        <p className="text-cream-200/60">Manage your upcoming trips and account details.</p>
                    </div>
                    <div>
                        <Button href="/booking">Book a New Ride</Button>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 md:px-6 py-12">

                <h2 className="text-2xl font-bold text-cream font-playfair mb-6">Your Bookings</h2>

                {bookings.length === 0 ? (
                    <div className="bg-navy-900/40 border border-navy-800 rounded-2xl p-12 text-center glass">
                        <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center mx-auto mb-4 text-cream-200/50">
                            <Calendar size={28} />
                        </div>
                        <h3 className="text-xl font-bold text-cream mb-2">No bookings yet</h3>
                        <p className="text-cream-200/60 mb-6 max-w-sm mx-auto">
                            You haven&apos;t made any bookings with us yet. Start planning your next premium trip today.
                        </p>
                        <Button href="/fleet">Explore Our Fleet</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="bg-navy-900/30 border border-navy-800 rounded-2xl p-6 hover:border-gold-500/30 transition-colors h-full flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-xs text-cream-200/50 uppercase tracking-widest font-semibold mb-1">
                                            Booking #{booking.id.slice(-6).toUpperCase()}
                                        </p>
                                        <h4 className="text-lg font-bold text-cream">{booking.vehicleName}</h4>
                                    </div>
                                    <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${getStatusColor(booking.status)}`}>
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="space-y-3 mb-6 flex-grow">
                                    <div className="flex items-start gap-3">
                                        <Calendar size={16} className="text-gold-500 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-sm text-cream-200/80">
                                                {new Date(booking.pickUpDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                    {booking.routeId && (
                                        <div className="flex items-start gap-3">
                                            <MapPin size={16} className="text-gold-500 mt-0.5 shrink-0" />
                                            <p className="text-sm text-cream-200/80">
                                                Outstation Route
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="pt-4 border-t border-navy-800/50 flex justify-between items-center">
                                    <div>
                                        <p className="text-xs text-cream-200/50 uppercase">Total Amount</p>
                                        <p className="font-bold text-gold-400">
                                            {booking.totalPrice ? `₹${booking.totalPrice.toLocaleString('en-IN')}` : 'To be estimated'}
                                        </p>
                                    </div>
                                    <button className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center text-cream hover:bg-gold-500 hover:text-navy-950 transition-colors">
                                        <Search size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
