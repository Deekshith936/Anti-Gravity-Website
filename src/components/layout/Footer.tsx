"use client";

import Link from "next/link";
import Image from "next/image";
import {
    Phone,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Twitter,
    ArrowUp,
} from "lucide-react";
import { COMPANY, NAV_LINKS, ROUTES } from "@/lib/constants";

const POPULAR_ROUTES = ROUTES.slice(0, 5);

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative bg-navy-950 border-t border-navy-700/30">
            {/* Gold Gradient Top Line */}
            <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Column 1: About */}
                    <div>
                        <Link href="/" className="flex items-center gap-3 mb-5 group">
                            <Image
                                src="/images/logo.png"
                                alt={COMPANY.name}
                                width={44}
                                height={44}
                                className="rounded-lg"
                            />
                            <div>
                                <p className="text-lg font-bold text-cream font-playfair">
                                    Nayana
                                </p>
                                <p className="text-[10px] tracking-[0.25em] uppercase text-gold-500 font-semibold">
                                    Tours & Travels
                                </p>
                            </div>
                        </Link>
                        <p className="text-sm text-cream-200/50 leading-relaxed mb-6">
                            Premium cab & travel operator based in Bangalore with 15+ years of
                            trusted excellence. Your comfort and safety is our priority.
                        </p>
                        <div className="flex items-center gap-3">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-9 h-9 rounded-full flex items-center justify-center border border-navy-700/50 text-cream-200/40 hover:border-gold-500/50 hover:text-gold-400 transition-all duration-300"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-base font-bold text-cream mb-5 font-playfair">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-cream-200/50 hover:text-gold-400 transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/terms"
                                    className="text-sm text-cream-200/50 hover:text-gold-400 transition-colors duration-300"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/privacy"
                                    className="text-sm text-cream-200/50 hover:text-gold-400 transition-colors duration-300"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Popular Routes */}
                    <div>
                        <h4 className="text-base font-bold text-cream mb-5 font-playfair">
                            Popular Routes
                        </h4>
                        <ul className="space-y-3">
                            {POPULAR_ROUTES.map((route) => (
                                <li key={route.id}>
                                    <Link
                                        href={`/routes/${route.id}`}
                                        className="text-sm text-cream-200/50 hover:text-gold-400 transition-colors duration-300"
                                    >
                                        Bangalore → {route.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h4 className="text-base font-bold text-cream mb-5 font-playfair">
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                                <div>
                                    <a
                                        href={`tel:${COMPANY.phone}`}
                                        className="text-sm text-cream-200/70 hover:text-gold-400 transition-colors"
                                    >
                                        {COMPANY.phone}
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                                <a
                                    href={`mailto:${COMPANY.email}`}
                                    className="text-sm text-cream-200/70 hover:text-gold-400 transition-colors"
                                >
                                    {COMPANY.email}
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                                <p className="text-sm text-cream-200/70">{COMPANY.address}</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-navy-700/30">
                <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-cream-200/30">
                        © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-1 text-xs text-cream-200/30 hover:text-gold-400 transition-colors cursor-pointer"
                    >
                        Back to top <ArrowUp size={12} />
                    </button>
                </div>
            </div>
        </footer>
    );
}
