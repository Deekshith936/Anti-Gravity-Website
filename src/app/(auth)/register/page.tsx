"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Mail, Lock, User } from "lucide-react";
import { registerUser } from "@/app/actions/auth";

const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await registerUser({
                name: data.name,
                email: data.email,
                password: data.password,
            });

            if (result.error) {
                setError(result.error);
            } else {
                router.push("/login?registered=true");
            }
        } catch (_err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="bg-navy-900/40 border border-navy-800 rounded-2xl p-8 backdrop-blur-sm gold-border shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold font-playfair text-gradient-gold mb-2">Create Account</h1>
                        <p className="text-cream-200/60 text-sm">Join Nayana Tours for a premium travel experience</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-cream-200/80">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User size={16} className="text-cream-200/40" />
                                </div>
                                <input
                                    {...register("name")}
                                    className="w-full bg-navy-950 border border-navy-700 rounded-lg pl-10 pr-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>
                            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-cream-200/80">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail size={16} className="text-cream-200/40" />
                                </div>
                                <input
                                    {...register("email")}
                                    type="email"
                                    className="w-full bg-navy-950 border border-navy-700 rounded-lg pl-10 pr-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                    placeholder="you@example.com"
                                />
                            </div>
                            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-cream-200/80">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={16} className="text-cream-200/40" />
                                </div>
                                <input
                                    {...register("password")}
                                    type="password"
                                    className="w-full bg-navy-950 border border-navy-700 rounded-lg pl-10 pr-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-cream-200/80">Confirm Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={16} className="text-cream-200/40" />
                                </div>
                                <input
                                    {...register("confirmPassword")}
                                    type="password"
                                    className="w-full bg-navy-950 border border-navy-700 rounded-lg pl-10 pr-4 py-3 text-cream placeholder:text-cream-200/30 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                            {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center items-center py-3 px-4 rounded-lg text-navy-950 font-bold bg-gold-500 hover:bg-gold-400 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                        >
                            {isLoading ? <Loader2 size={18} className="animate-spin" /> : "Create Account"}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-cream-200/60">
                        Already have an account?{" "}
                        <Link href="/login" className="text-gold-400 hover:text-gold-300 font-medium transition-colors">
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
