import Link from "next/link";
import Button from "@/components/ui/Button";

const PlaceholderContent = ({
    title,
    description,
}: {
    title: string;
    description: string;
}) => (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 text-cream pt-20">
        <div className="max-w-xl mx-auto space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase border border-gold-500/30 text-gold-400 bg-gold-500/5">
                Coming Soon
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-playfair text-gradient-gold">
                {title}
            </h1>
            <p className="text-lg text-cream-200/60 leading-relaxed">
                {description}
            </p>
            <div className="pt-4">
                <Button href="/">Return Home</Button>
            </div>
        </div>
    </div>
);

export default function CorporatePage() {
    return (
        <PlaceholderContent
            title="Corporate Services"
            description="Tailored transport solutions for businesses. We are finalizing our corporate portal for seamless booking and management."
        />
    );
}
