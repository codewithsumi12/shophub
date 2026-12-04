import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Toasts from "./components/Toasts";
import ChatWidget from "./components/ChatWidget";

export const metadata: Metadata = {
  title: "ShopHub — Quality Tech Products",
  description:
    "ShopHub is an online store for headphones, wearables, office gear and accessories."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <Toasts />
        <ChatWidget />
      </body>
    </html>
  );
}
