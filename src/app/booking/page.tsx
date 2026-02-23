"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { VEHICLES, ROUTES } from "@/lib/constants";
import { ChevronRight, Calendar, MapPin, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import { createBooking } from "@/app/actions/booking";

// Need a complex schema for the full booking
const bookingSchema = z.object({
    vehicleId: z.string().min(1, "Please select a vehicle"),
    routeId: z.string().optional(),
    tripType: z.enum(["local", "outstation"]),
    pickUpDate: z.string().min(1, "Please select a pickup date"),
    pickUpTime: z.string().min(1, "Please select a pickup time"),
    dropOffDate: z.string().optional(),
    guestName: z.string().min(2, "Name is required"),
    guestPhone: z.string().min(10, "Valid phone is required"),
    guestEmail: z.string().email("Valid email is required"),
    specialRequests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const STEPS = ["Trip Details", "Vehicle Selection", "Guest Info", "Summary"];

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        formState: { errors },
    } = useForm<BookingFormData>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            tripType: "local",
        },
    });

    const formData = watch();

    const nextStep = async () => {
        let fieldsToValidate: (keyof BookingFormData)[] = [];

        // Validate fields based on current step
        if (currentStep === 0) {
            fieldsToValidate = formData.tripType === "outstation"
                ? ["tripType", "routeId", "pickUpDate", "pickUpTime", "dropOffDate"]
                : ["tripType", "pickUpDate", "pickUpTime"];
        } else if (currentStep === 1) {
            fieldsToValidate = ["vehicleId"];
        } else if (currentStep === 2) {
            fieldsToValidate = ["guestName", "guestPhone", "guestEmail"];
        }

        const isValid = await trigger(fieldsToValidate);
        if (isValid) {
            setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const prevStep = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 0));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const onSubmit = async (data: BookingFormData) => {
        if (currentStep !== 3) return; // Only submit on final step

        setIsSubmitting(true);

        try {
            // Determine price estimation for real submission
            const selectedV = VEHICLES.find(v => v.id === data.vehicleId);
            const selectedR = ROUTES.find(r => r.id === data.routeId);

            let price = 0;
            if (selectedV) {
                if (data.tripType === "local") price = selectedV.localPrice;
                else if (data.tripType === "outstation" && selectedR) price = selectedR.price;
                else if (data.tripType === "outstation") price = selectedV.outstationPrice * 300;
            }

            const result = await createBooking({ ...data, totalPrice: price });

            if (result.success) {
                setIsSuccess(true);
            } else {
                console.error("Failed:", result.error);
                // Would show a toast here
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Derived data for Summary
    const selectedVehicle = VEHICLES.find(v => v.id === formData.vehicleId);
    const selectedRoute = ROUTES.find(r => r.id === formData.routeId);

    // Simple price estimation logic just for UI display
    let estimatedPrice = 0;
    if (selectedVehicle) {
        if (formData.tripType === "local") {
            estimatedPrice = selectedVehicle.localPrice;
        } else if (formData.tripType === "outstation" && selectedRoute) {
            estimatedPrice = selectedRoute.price; // This would use real logic in prod
        } else if (formData.tripType === "outstation") {
            estimatedPrice = selectedVehicle.outstationPrice * 300; // Base estimate 300km/day
        }
    }

    if (isSuccess) {
        return (
            <main className="min-h-screen pt-32 pb-16 bg-navy-950 flex flex-col items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md w-full bg-navy-900/40 border border-gold-500/30 rounded-3xl p-8 text-center glass"
                >
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} className="text-green-400" />
                    </div>
                    <h2 className="text-3xl font-bold font-playfair text-cream mb-4">Request Received!</h2>
                    <p className="text-cream-200/70 mb-8">
                        Thank you for choosing Nayana Tours. We have received your booking request and our team will contact you shortly to confirm availability and finalize the details.
                    </p>
                    <Button href="/dashboard" className="w-full justify-center">
                        View My Bookings
                    </Button>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-24 pb-16 bg-navy-950">
            {/* Header */}
            <section className="relative pt-8 pb-12">
                <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold font-playfair text-cream text-center mb-8">
                        Book Your Premium Ride
                    </h1>

                    {/* Stepper logic */}
                    <div className="flex items-center justify-between relative mb-12">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-navy-800 -z-10" />
                        <div
                            className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-gold-500 -z-10 transition-all duration-500 ease-in-out"
                            style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
                        />

                        {STEPS.map((step, index) => (
                            <div key={index} className="flex flex-col items-center gap-2">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${index <= currentStep
                                    ? "bg-gold-500 text-navy-950 border-2 border-navy-950"
                                    : "bg-navy-900 border-2 border-navy-800 text-cream-200/50"
                                    }`}>
                                    {index < currentStep ? <CheckCircle2 size={16} /> : index + 1}
                                </div>
                                <span className={`text-xs font-semibold uppercase tracking-wider hidden sm:block ${index <= currentStep ? "text-gold-400" : "text-cream-200/30"
                                    }`}>
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-3xl mx-auto px-4 md:px-6">
                <div className="bg-navy-900/20 border border-navy-800 rounded-3xl p-6 md:p-10 backdrop-blur-sm gold-border">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <AnimatePresence mode="wait">

                            {/* STEP 1: Trip Details */}
                            {currentStep === 0 && (
                                <motion.div
                                    key="step0"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold text-cream font-playfair mb-6 flex items-center gap-3">
                                        <MapPin className="text-gold-500" /> When and Where?
                                    </h3>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div
                                            onClick={() => setValue("tripType", "local")}
                                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.tripType === "local"
                                                ? "border-gold-500 bg-gold-500/10 text-cream"
                                                : "border-navy-800 bg-navy-950/50 text-cream-200/50 hover:border-gold-500/50"
                                                }`}
                                        >
                                            <div className="font-bold mb-1">Local Rental</div>
                                            <div className="text-xs opacity-70">8Hrs / 80Km Package</div>
                                        </div>
                                        <div
                                            onClick={() => setValue("tripType", "outstation")}
                                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.tripType === "outstation"
                                                ? "border-gold-500 bg-gold-500/10 text-cream"
                                                : "border-navy-800 bg-navy-950/50 text-cream-200/50 hover:border-gold-500/50"
                                                }`}
                                        >
                                            <div className="font-bold mb-1">Outstation</div>
                                            <div className="text-xs opacity-70">Multiday / Intercity Trips</div>
                                        </div>
                                    </div>

                                    {formData.tripType === "outstation" && (
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-cream-200/80">Destination / Route</label>
                                            <select
                                                {...register("routeId")}
                                                className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-gold-500 transition-colors"
                                            >
                                                <option value="">Custom Outstation (Enter details later)</option>
                                                {ROUTES.map(r => (
                                                    <option value={r.id} key={r.id}>{r.from} to {r.to}</option>
                                                ))}
                                            </select>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-cream-200/80">Pickup Date</label>
                                            <input
                                                type="date"
                                                {...register("pickUpDate")}
                                                min={new Date().toISOString().split('T')[0]} // Ensure dates are in the future
                                                className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-gold-500 transition-colors"
                                            />
                                            {errors.pickUpDate && <p className="text-red-400 text-xs mt-1">{errors.pickUpDate.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-cream-200/80">Pickup Time</label>
                                            <input
                                                type="time"
                                                {...register("pickUpTime")}
                                                className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-gold-500 transition-colors"
                                            />
                                            {errors.pickUpTime && <p className="text-red-400 text-xs mt-1">{errors.pickUpTime.message}</p>}
                                        </div>
                                    </div>

                                    {formData.tripType === "outstation" && (
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-cream-200/80">Drop-off Date (Return)</label>
                                            <input
                                                type="date"
                                                {...register("dropOffDate")}
                                                min={formData.pickUpDate || new Date().toISOString().split('T')[0]}
                                                className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-gold-500 transition-colors"
                                            />
                                            {errors.dropOffDate && <p className="text-red-400 text-xs mt-1">{errors.dropOffDate.message}</p>}
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {/* STEP 2: Vehicle Selection */}
                            {currentStep === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold text-cream font-playfair mb-6 flex items-center gap-3">
                                        Choose Your Ride
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                        {VEHICLES.map(v => (
                                            <div
                                                key={v.id}
                                                onClick={() => setValue("vehicleId", v.id)}
                                                className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.vehicleId === v.id
                                                    ? "border-gold-500 bg-navy-800"
                                                    : "border-navy-800 bg-navy-950/50 hover:border-gold-500/50"
                                                    }`}
                                            >
                                                {formData.vehicleId === v.id && (
                                                    <div className="absolute top-3 right-3 text-gold-500">
                                                        <CheckCircle2 size={24} />
                                                    </div>
                                                )}
                                                <div className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-1">{v.category} Class</div>
                                                <div className="text-lg font-bold text-cream mb-2">{v.name}</div>
                                                <div className="text-sm text-cream-200/60 mb-3">{v.seats} Seats • {v.luggage} Bags • {v.ac ? 'AC' : 'Non-AC'}</div>

                                                <div className="pt-3 border-t border-navy-700/50 text-sm">
                                                    {formData.tripType === "local" ? (
                                                        <span>₹{v.localPrice.toLocaleString("en-IN")} <span className="text-xs text-cream-200/40">for 8hr/80km</span></span>
                                                    ) : (
                                                        <span>₹{v.outstationPrice} <span className="text-xs text-cream-200/40">per km</span></span>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {errors.vehicleId && <p className="text-red-400 text-sm mt-2">{errors.vehicleId.message}</p>}
                                </motion.div>
                            )}

                            {/* STEP 3: Guest Info */}
                            {currentStep === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold text-cream font-playfair mb-6 flex items-center gap-3">
                                        Traveller Details
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-cream-200/80">Full Name</label>
                                            <input
                                                {...register("guestName")}
                                                className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-gold-500 transition-colors"
                                                placeholder="John Doe"
                                            />
                                            {errors.guestName && <p className="text-red-400 text-xs mt-1">{errors.guestName.message}</p>}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-cream-200/80">Phone Number</label>
                                                <input
                                                    {...register("guestPhone")}
                                                    className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-gold-500 transition-colors"
                                                    placeholder="+91 98765 43210"
                                                />
                                                {errors.guestPhone && <p className="text-red-400 text-xs mt-1">{errors.guestPhone.message}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-cream-200/80">Email Address</label>
                                                <input
                                                    {...register("guestEmail")}
                                                    type="email"
                                                    className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-gold-500 transition-colors"
                                                    placeholder="you@example.com"
                                                />
                                                {errors.guestEmail && <p className="text-red-400 text-xs mt-1">{errors.guestEmail.message}</p>}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-cream-200/80">Special Requests / Pickup Address</label>
                                            <textarea
                                                {...register("specialRequests")}
                                                rows={3}
                                                className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-cream resize-none focus:outline-none focus:border-gold-500 transition-colors"
                                                placeholder="Any specific requirements or exact pickup location..."
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* STEP 4: Summary */}
                            {currentStep === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <h3 className="text-2xl font-bold text-cream font-playfair mb-6 flex items-center gap-3">
                                        Review & Confirm
                                    </h3>

                                    <div className="bg-navy-950 rounded-2xl border border-navy-800 overflow-hidden">
                                        <div className="p-6 border-b border-navy-800">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <p className="text-sm text-gold-500 uppercase tracking-widest font-bold mb-1">
                                                        {formData.tripType === 'local' ? 'Local Rental' : 'Outstation Journey'}
                                                    </p>
                                                    <h4 className="text-xl font-bold text-cream">{selectedVehicle?.name || 'Vehicle'}</h4>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm text-cream-200/50 uppercase tracking-widest font-bold mb-1">Est. Cost</p>
                                                    <p className="text-2xl font-bold text-gold-400">₹{estimatedPrice.toLocaleString('en-IN')}</p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-y-4 text-sm">
                                                <div>
                                                    <p className="text-cream-200/50 mb-1">Pickup Information</p>
                                                    <p className="text-cream font-medium">{formData.pickUpDate} at {formData.pickUpTime}</p>
                                                </div>
                                                {formData.tripType === 'outstation' && (
                                                    <div>
                                                        <p className="text-cream-200/50 mb-1">Route</p>
                                                        <p className="text-cream font-medium">{selectedRoute ? `${selectedRoute.from} to ${selectedRoute.to}` : 'Custom Outstation'}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="p-6 bg-navy-900/30">
                                            <p className="text-sm text-cream-200/50 mb-3 uppercase tracking-wider font-semibold">Guest Details</p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-cream-200/80">
                                                <p><span className="font-medium text-cream mr-2">Name:</span> {formData.guestName}</p>
                                                <p><span className="font-medium text-cream mr-2">Phone:</span> {formData.guestPhone}</p>
                                                <p className="sm:col-span-2"><span className="font-medium text-cream mr-2">Email:</span> {formData.guestEmail}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-sm text-cream-200/50 bg-gold-500/5 border border-gold-500/20 p-4 rounded-xl">
                                        <strong className="text-gold-400">Note:</strong> This is a booking request. No payment is required right now. Our team will contact you to confirm the booking and discuss payment options.
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <div className="mt-10 pt-6 border-t border-navy-700/50 flex justify-between items-center">
                            {currentStep > 0 ? (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="px-6 py-2.5 rounded-full text-sm font-bold text-cream-200 hover:text-white bg-navy-800 hover:bg-navy-700 transition flex items-center gap-2"
                                >
                                    <ArrowLeft size={16} /> Back
                                </button>
                            ) : (
                                <div></div> // empty div for flex spacing
                            )}

                            {currentStep < STEPS.length - 1 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="px-8 py-2.5 rounded-full text-sm font-bold bg-gold-500 text-navy-950 hover:bg-gold-400 transition flex items-center gap-2"
                                >
                                    Continue <ChevronRight size={16} />
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-8 py-2.5 rounded-full text-sm font-bold bg-gold-500 text-navy-950 hover:bg-gold-400 transition flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Processing</> : "Confirm Request"}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}
