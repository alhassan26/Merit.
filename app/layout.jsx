import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/StoreProvider";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });

export const metadata = {
    title: "Merit - Shop with confidence",
    description: "Merit - Premium marketplace for quality products. Free shipping, easy returns, and trusted sellers.",
    metadataBase: new URL("https://merit.com"),
    openGraph: {
        title: "Merit - Shop with confidence",
        description: "Premium marketplace for quality products. Free shipping, easy returns, and trusted sellers.",
        type: "website",
        siteName: "Merit",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${outfit.variable} antialiased`}>
            <body className="font-sans antialiased">
                <StoreProvider>
                    <Toaster position="bottom-right" />
                    {children}
                </StoreProvider>
            </body>
        </html>
    );
}
