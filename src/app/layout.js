import { K2D } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/cart";
import { AuthProvider } from "@/context/auth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

const k2d = K2D({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-k2d" });

export const metadata = {
  title: { default: "Catche Beer — demo de delivery de bebidas", template: "%s · Catche Beer (demo)" },
  description: "Projeto demonstrativo de um delivery de bebidas. Nenhum pedido é processado e nada é cobrado.",
};

export const viewport = { themeColor: "#121110" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={k2d.variable}>
      <body>
        <CartProvider>
          <AuthProvider>
            <Header />
            <main className="pb-8">{children}</main>
            <Footer />
            <BottomNav />
          </AuthProvider>
        </CartProvider>
      </body>
    </html>
  );
}
