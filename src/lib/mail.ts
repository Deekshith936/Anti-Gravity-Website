import nodemailer from "nodemailer";

export const sendEmail = async ({
    to,
    subject,
    text,
    html,
}: {
    to: string;
    subject: string;
    text?: string;
    html?: string;
}) => {
    try {
        // Create a test account if no real credentials are provided
        // This is useful for local development
        const testAccount = await nodemailer.createTestAccount();

        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_SERVER_HOST || "smtp.ethereal.email",
            port: Number(process.env.EMAIL_SERVER_PORT) || 587,
            secure: process.env.EMAIL_SERVER_SECURE === "true",
            auth: {
                user: process.env.EMAIL_SERVER_USER || testAccount.user,
                pass: process.env.EMAIL_SERVER_PASSWORD || testAccount.pass,
            },
        });

        const info = await transporter.sendMail({
            from: process.env.EMAIL_FROM || '"Nayana Tours" <no-reply@nayanatours.com>',
            to,
            subject,
            text,
            html,
        });

        console.log("Message sent: %s", info.messageId);

        if (!process.env.EMAIL_SERVER_HOST) {
            console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
        }

        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, error };
    }
};
