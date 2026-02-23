"use client"

import { useState } from "react";
import { updateBookingStatus } from "@/app/actions/admin";
import { Loader2 } from "lucide-react";

export default function BookingStatusForm({ bookingId, currentStatus }: { bookingId: string, currentStatus: string }) {
    const [status, setStatus] = useState(currentStatus);
    const [isUpdating, setIsUpdating] = useState(false);

    const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value;
        setStatus(newStatus);
        setIsUpdating(true);

        const result = await updateBookingStatus(bookingId, newStatus);

        if (!result.success) {
            // Revert on failure
            setStatus(currentStatus);
            alert("Failed to update status");
        }

        setIsUpdating(false);
    };

    return (
        <div className="flex items-center gap-2">
            <div className="relative">
                <select
                    value={status}
                    onChange={handleStatusChange}
                    disabled={isUpdating}
                    className={`appearance-none bg-navy-950 border rounded-lg px-3 py-1.5 pr-8 text-xs font-semibold uppercase tracking-wider focus:outline-none transition-colors cursor-pointer ${status === 'PENDING' ? 'border-yellow-500/50 text-yellow-500' :
                            status === 'CONFIRMED' ? 'border-green-500/50 text-green-400' :
                                status === 'COMPLETED' ? 'border-blue-500/50 text-blue-400' :
                                    status === 'CANCELLED' ? 'border-red-500/50 text-red-400' :
                                        'border-navy-700 text-cream'
                        }`}
                >
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
                <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-cream-200/50">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>
            {isUpdating && <Loader2 size={14} className="animate-spin text-gold-500" />}
        </div>
    );
}
