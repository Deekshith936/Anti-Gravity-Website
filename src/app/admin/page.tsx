import { prisma } from "@/lib/prisma";
import { Users, Calendar, Banknote, Clock } from "lucide-react";
import Button from "@/components/ui/Button";

export default async function AdminDashboard() {
    // Quick stats aggregation
    const [totalBookings, pendingBookings, recentBookings, users, contactMessages] = await Promise.all([
        prisma.booking.count(),
        prisma.booking.count({ where: { status: "PENDING" } }),
        prisma.booking.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: { user: { select: { name: true, email: true } } }
        }),
        prisma.user.count(),
        prisma.contactMessage.count({ where: { status: "UNREAD" } })
    ]);

    const stats = [
        { label: "Total Bookings", value: totalBookings, icon: Calendar, color: "text-blue-400" },
        { label: "Pending Requests", value: pendingBookings, icon: Clock, color: "text-yellow-400" },
        { label: "Registered Users", value: users, icon: Users, color: "text-green-400" },
        { label: "Unread Messages", value: contactMessages, icon: Banknote, color: "text-purple-400" },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold font-playfair text-cream">Dashboard Overview</h1>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-navy-900/50 border border-navy-800 rounded-2xl p-6 hover:border-gold-500/30 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <stat.icon size={24} className={stat.color} />
                        </div>
                        <p className="text-sm font-medium text-cream-200/60 mb-1">{stat.label}</p>
                        <h3 className="text-3xl font-bold text-cream">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-navy-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-cream">Recent Booking Requests</h2>
                    <Button href="/admin/bookings" variant="secondary" className="px-4 py-2 text-xs">
                        View All
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-navy-950/50 text-xs uppercase text-cream-200/50 font-semibold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Booking ID</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Vehicle</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-navy-800 text-sm">
                            {recentBookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-navy-800/20 transition-colors">
                                    <td className="px-6 py-4 text-cream-200 font-mono text-xs">#{booking.id.slice(-6).toUpperCase()}</td>
                                    <td className="px-6 py-4">
                                        <p className="text-cream font-medium">{booking.guestName}</p>
                                        <p className="text-xs text-cream-200/50">{booking.guestEmail}</p>
                                    </td>
                                    <td className="px-6 py-4 text-cream-200">{booking.vehicleName}</td>
                                    <td className="px-6 py-4 text-cream-200">
                                        {new Date(booking.pickUpDate).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${booking.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                                                booking.status === 'CONFIRMED' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                                    'bg-navy-800 text-cream-200'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {recentBookings.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-cream-200/50">
                                        No recent bookings found.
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
