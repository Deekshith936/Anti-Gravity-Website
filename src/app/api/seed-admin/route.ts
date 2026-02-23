import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const adminEmail = "admin@nayanatours.com";
        const adminPassword = "password123";

        const existingAdmin = await prisma.user.findUnique({
            where: { email: adminEmail },
        });

        if (existingAdmin) {
            return NextResponse.json({ message: "Admin already exists" });
        }

        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        await prisma.user.create({
            data: {
                name: "Master Admin",
                email: adminEmail,
                password: hashedPassword,
                role: "ADMIN",
            },
        });

        return NextResponse.json({
            message: "Admin created successfully",
            email: adminEmail,
            password: adminPassword
        });
    } catch (error) {
        console.error("Seed error:", error);
        return NextResponse.json({ error: "Failed to seed admin" }, { status: 500 });
    }
}
