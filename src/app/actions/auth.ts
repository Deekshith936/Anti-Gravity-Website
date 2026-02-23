"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function registerUser(data: { name: string; email: string; password: string }) {
    try {
        const existingUser = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (existingUser) {
            return { error: "User already exists with this email" };
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        // TODO: The User schema in Prisma currently doesn't have a `password` field in the example schema
        // For a full implementation, you need to add `password String?` to the User model.
        // Assuming it will be added:

        await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
            },
        });

        return { success: true };
    } catch (error) {
        console.error("Registration error:", error);
        return { error: "Something went wrong during registration" };
    }
}
