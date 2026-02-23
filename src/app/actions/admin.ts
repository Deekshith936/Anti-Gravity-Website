"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function updateBookingStatus(bookingId: string, newStatus: string) {
    try {
        const session = await auth();

        // Ensure user is ADMIN
        if (!session?.user || session.user.role !== "ADMIN") {
            return { success: false, error: "Unauthorized access" };
        }

        const validStatuses = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];
        if (!validStatuses.includes(newStatus)) {
            return { success: false, error: "Invalid status" };
        }

        await prisma.booking.update({
            where: { id: bookingId },
            data: { status: newStatus },
        });

        // Revalidate the admin and user pages to reflect new status
        revalidatePath("/admin");
        revalidatePath("/admin/bookings");
        revalidatePath("/dashboard");

        return { success: true };
    } catch (error) {
        console.error("Failed to update booking status:", error);
        return { success: false, error: "Failed to update booking status" };
    }
}
