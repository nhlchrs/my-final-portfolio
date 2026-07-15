import Preloader from "@/components/ui/preloader";
import { jostMedium, openSans } from "./fonts";
import "./globals.css";
import Providers from "./providers";

export const metadata = {
    title: "Nihal Chaurasia | Backend Engineer & Full Stack Developer",
    description:
        "Nihal Chaurasia is a backend engineer and full stack developer building scalable systems, payment platforms, cloud-native products, and modern web experiences.",
    keywords: [
        "Nihal Chaurasia",
        "Backend Engineer",
        "Full Stack Developer",
        "Payments Engineering",
        "AWS",
        "Node.js",
        "React",
        "Portfolio",
    ],
    openGraph: {
        title: "Nihal Chaurasia | Backend Engineer & Full Stack Developer",
        description:
            "Explore Nihal Chaurasia's work in backend engineering, payments systems, cloud platforms, and modern product development.",
        type: "website",
        url: "https://www.nihalchaurasia.com",
    },
    twitter: {
        card: "summary_large_image",
        title: "Nihal Chaurasia | Backend Engineer & Full Stack Developer",
        description:
            "Backend engineer and full stack developer focused on scalable platforms, payments, and cloud-native product engineering.",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body
                className={`${jostMedium.className} ${openSans.variable} over-hiddenn position-relative`}
            >
                <Preloader />
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
