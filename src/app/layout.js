import "./globals.css";
import Header from "../components/Header";
import Footer from "@/components/Footer";
import Providers from "./Providers"; // ✅ import wrapper

export const metadata = {
  title: "The Wizard's Marketplace",
  description: "A marketplace for wizards and witches.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
