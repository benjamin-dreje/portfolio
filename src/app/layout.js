import "./globals.css";
import Navbar from "../components/Navbar";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export const metadata = {
  title: "Benjamin Dreje | MERN Fullstack Developer",
  description:
    "Portfolio of Benjamin Dreje, a MERN fullstack developer building thoughtful web experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        <main>{children}</main>
        <ContactSection />
        <Footer />
      </body>
    </html>
  );
}
