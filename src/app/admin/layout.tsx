import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, Users, Car, Settings } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await auth();

    // Secure the admin route: only users with ADMIN role can access
    if (!session?.user || session.user.role !== "ADMIN") {
        redirect("/login");
    }

    const navItems = [
        { label: "Overview", href: "/admin", icon: LayoutDashboard },
        { label: "Bookings", href: "/admin/bookings", icon: CalendarDays },
        { label: "Customers", href: "/admin/customers", icon: Users },
        { label: "Fleet & Routes", href: "/admin/fleet", icon: Car },
        { label: "Settings", href: "/admin/settings", icon: Settings },
    ];

    return (
        <div className="flex min-h-screen bg-navy-950 pt-20">
            {/* Admin Sidebar */}
            <aside className="w-64 bg-navy-900 border-r border-navy-800 hidden md:block">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-cream font-playfair mb-6 text-gradient-gold">Admin Control</h2>
                    <nav className="space-y-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-cream-200/70 hover:bg-navy-800 hover:text-gold-400 transition-colors"
                            >
                                <item.icon size={18} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>
            </aside>

            {/* Admin Main Content */}
            <main className="flex-1 overflow-x-hidden">
                <div className="p-6 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
