import "./globals.css";
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rohnvest | African-Focused Private Equity",
  description:
    "Growth capital and operational partnership for exceptional West African businesses.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

/* ---------- Header ---------- */
function Header() {
  return (
    <header className="border-b border-borderGray">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="font-serif text-xl text-navy">Rohnvest</div>
        <nav className="flex items-center gap-6 text-sm">
          <a href="/about">About</a>
          <a href="/sectors">Sectors</a>
          <a href="/portfolio">Portfolio</a>
          <a href="/insights">Insights</a>
          <a
            href="/contact"
            className="bg-navy text-white px-4 py-2 rounded-md"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="bg-navyDark text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="font-serif text-lg mb-2">Rohnvest</div>
          <p className="text-gray-300">
            African-focused private equity with skin in the game.
          </p>
        </div>

        <div>
          <p className="font-semibold mb-2">Company</p>
          <ul className="space-y-1 text-gray-300">
            <li><a href="/about">About</a></li>
            <li><a href="/team">Team</a></li>
            <li><a href="/approach">Our Approach</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-2">Focus</p>
          <ul className="space-y-1 text-gray-300">
            <li><a href="/sectors">Sectors</a></li>
            <li><a href="/portfolio">Portfolio</a></li>
            <li><a href="/insights">Insights</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-2">Contact</p>
          <p className="text-gray-300">invest@rohnvest.com</p>
          <p className="text-gray-300 mt-2">
            Dubai · Accra · Lagos
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-xs text-gray-400">
        © 2025 Rohnvest. All rights reserved.
      </div>
    </footer>
  );
}

