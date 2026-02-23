const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
    const adminEmail = "admin@nayanatours.com";
    const adminPassword = "password123";

    const existingAdmin = await prisma.user.findUnique({
        where: { email: adminEmail },
    });

    if (existingAdmin) {
        console.log("Admin user already exists.");
        return;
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

    console.log("Admin user created successfully!");
    console.log("Email: " + adminEmail);
    console.log("Password: " + adminPassword);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
