"use client";

import Link from "next/link";
import { type ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    href?: string;
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit";
    disabled?: boolean;
}

const variants = {
    primary:
        "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold hover:from-gold-400 hover:to-gold-300 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30",
    secondary:
        "bg-transparent border-2 border-gold-500/40 text-gold-400 font-medium hover:border-gold-400 hover:bg-gold-500/10",
    ghost:
        "bg-transparent text-gold-400 font-medium hover:bg-navy-700/50 hover:text-gold-300",
};

const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-xl",
};

export default function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    onClick,
    className = "",
    type = "button",
    disabled = false,
}: ButtonProps) {
    const baseClasses = `inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`;

    if (href) {
        return (
            <Link href={href} className={baseClasses}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={baseClasses}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
