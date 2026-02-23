"use server";

import { prisma } from "@/lib/prisma";
import * as z from "zod";
import { auth } from "@/auth";
import { sendEmail } from "@/lib/mail";

const bookingSchema = z.object({
    vehicleId: z.string(),
    routeId: z.string().optional(),
    tripType: z.string(),
    pickUpDate: z.string(),
    pickUpTime: z.string(),
    dropOffDate: z.string().optional(),
    guestName: z.string(),
    guestPhone: z.string(),
    guestEmail: z.string(),
    specialRequests: z.string().optional(),
    totalPrice: z.number().optional()
});

export async function createBooking(data: z.infer<typeof bookingSchema>) {
    try {
        const session = await auth();
        const userId = session?.user?.id; // will be undefined if guest

        const validatedData = bookingSchema.parse({
            ...data,
            totalPrice: Number(data.totalPrice) || 0
        });

        // Parse date strings to Date objects
        const pickUpDateTimeKey = `${validatedData.pickUpDate}T${validatedData.pickUpTime}:00.000Z`;
        const pickUpDateObj = new Date(pickUpDateTimeKey);

        // Handling timezone offsets is complex, for this MVP we store as is
        // In a real app we'd use date-fns and proper timezone handling

        await prisma.booking.create({
            data: {
                userId,
                vehicleId: validatedData.vehicleId,
                vehicleName: "Vehicle ID: " + validatedData.vehicleId, // Lookup real name in production if needed here, or store ID
                routeId: validatedData.routeId,
                pickUpDate: pickUpDateObj,
                dropOffDate: validatedData.dropOffDate ? new Date(`${validatedData.dropOffDate}T00:00:00.000Z`) : null,
                guestName: validatedData.guestName,
                guestEmail: validatedData.guestEmail,
                guestPhone: validatedData.guestPhone,
                specialRequests: validatedData.specialRequests,
                totalPrice: validatedData.totalPrice,
                status: "PENDING"
            },
        });

        // Send Confirmation Email
        if (validatedData.guestEmail) {
            await sendEmail({
                to: validatedData.guestEmail,
                subject: "Booking Request Received - Nayana Tours",
                text: `Hello ${validatedData.guestName},\n\nWe have received your booking request for ${validatedData.vehicleId}.\n\nOur team will review your request and get back to you shortly.\n\nThank you for choosing Nayana Tours.`,
                html: `
                    <h2>Booking Request Received</h2>
                    <p>Hello <b>${validatedData.guestName}</b>,</p>
                    <p>We have received your booking request for <strong>${validatedData.vehicleId}</strong>.</p>
                    <p>Pickup Date: ${pickUpDateObj.toLocaleDateString()}</p>
                    <br/>
                    <p>Our team will review your request and get back to you shortly.</p>
                    <br/>
                    <p>Thank you for choosing Nayana Tours.</p>
                `
            });
        }

        return { success: true };
    } catch (error) {
        console.error("Booking creation error:", error);
        return { success: false, error: "Failed to create booking" };
    }
}
