import Preloader from "@/components/ui/preloader";
import { jostMedium, openSans } from "./fonts";
import "./globals.css";
import Providers from "./providers";

export const metadata = {
    title: "Nihal Chaurasia | Portfolio",
    description: "Personal portfolio of Nihal Chaurasia, a developer focused on modern web experiences.",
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
