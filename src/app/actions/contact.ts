"use server";

import { prisma } from "@/lib/prisma";
import * as z from "zod";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(10, "Please enter a valid phone number").optional().or(z.literal('')),
    subject: z.string().min(5, "Subject must be at least 5 characters"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function submitContactForm(data: z.infer<typeof formSchema>) {
    try {
        const validatedData = formSchema.parse(data);

        await prisma.contactMessage.create({
            data: {
                name: validatedData.name,
                email: validatedData.email,
                phone: validatedData.phone || null,
                subject: validatedData.subject,
                message: validatedData.message,
            },
        });

        return { success: true };
    } catch (error) {
        console.error("Error submitting contact form:", error);
        return { success: false, error: "Failed to submit message." };
    }
}
