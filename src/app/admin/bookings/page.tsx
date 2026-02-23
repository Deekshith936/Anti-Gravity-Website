import { prisma } from "@/lib/prisma";
import { Calendar, Search, Filter } from "lucide-react";
import BookingStatusForm from "./BookingStatusForm";

export default async function AdminBookingsPage() {
    const bookings = await prisma.booking.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-3xl font-bold font-playfair text-cream">Manage Bookings</h1>

                <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-grow sm:flex-grow-0">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={16} className="text-cream-200/40" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search ID, Name..."
                            className="w-full bg-navy-900 border border-navy-800 rounded-lg pl-10 pr-4 py-2 text-sm text-cream focus:outline-none focus:border-gold-500 transition-colors"
                        />
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-navy-900 border border-navy-800 text-cream-200 hover:text-gold-400 hover:border-gold-500/50 transition-colors flex items-center gap-2 text-sm">
                        <Filter size={16} /> Filter
                    </button>
                </div>
            </div>

            <div className="bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead className="bg-navy-950/50 text-xs uppercase text-cream-200/50 font-semibold tracking-wider border-b border-navy-800">
                            <tr>
                                <th className="px-6 py-4">Booking Details</th>
                                <th className="px-6 py-4">Trip Info</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Status & Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-navy-800 text-sm">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-navy-800/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <p className="font-mono text-xs text-gold-500 mb-1">#{booking.id.slice(-6).toUpperCase()}</p>
                                        <p className="text-cream font-medium">{booking.vehicleName}</p>
                                        <p className="text-xs text-cream-200/50 mt-1">
                                            {new Date(booking.createdAt).toLocaleDateString()}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-cream flex items-center gap-2">
                                            <Calendar size={14} className="text-gold-500" />
                                            {new Date(booking.pickUpDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </p>
                                        <p className="text-xs text-cream-200/60 mt-1 pl-5">
                                            {booking.routeId ? "Outstation Route" : "Local Rental"}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-cream font-medium">{booking.guestName}</p>
                                        <p className="text-xs text-cream-200/60">{booking.guestPhone}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <BookingStatusForm
                                            bookingId={booking.id}
                                            currentStatus={booking.status}
                                        />
                                    </td>
                                </tr>
                            ))}
                            {bookings.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-cream-200/50">
                                        <Search size={32} className="mx-auto mb-3 opacity-20" />
                                        <p>No bookings found in the database.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
