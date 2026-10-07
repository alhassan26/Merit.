import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/StoreProvider";
import { getServerSession } from "next-auth";
import AuthProvider from "@/components/auth/AuthProvider";
import { authOptions } from "@/lib/auth";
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

export default async function RootLayout({ children }) {
    const session = await getServerSession(authOptions);

    return (
        <html lang="en" className={`${outfit.variable} antialiased`}>
            <body className="font-sans antialiased">
                <AuthProvider session={session}>
                    <StoreProvider>
                        <Toaster position="bottom-right" />
                        {children}
                    </StoreProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
