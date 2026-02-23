"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Mail, Lock } from "lucide-react";

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await signIn("credentials", {
                redirect: false,
                email: data.email,
                password: data.password,
            });

            if (result?.error) {
                setError("Invalid email or password");
            } else {
                router.push("/dashboard");
                router.refresh();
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
                        <h1 className="text-3xl font-bold font-playfair text-gradient-gold mb-2">Welcome Back</h1>
                        <p className="text-cream-200/60 text-sm">Sign in to manage your bookings and profile</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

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

                        <div className="flex items-center justify-end text-sm">
                            <Link href="#" className="text-gold-400 hover:text-gold-300 transition-colors">
                                Forgot password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center items-center py-3 px-4 rounded-lg text-navy-950 font-bold bg-gold-500 hover:bg-gold-400 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                        >
                            {isLoading ? <Loader2 size={18} className="animate-spin" /> : "Sign In"}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-cream-200/60">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="text-gold-400 hover:text-gold-300 font-medium transition-colors">
                            Create Account
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
