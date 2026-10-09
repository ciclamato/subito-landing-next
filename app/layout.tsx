import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Súbito Red · Laboratorio de Ideas",
  description:
    "Laboratorio de ideas que fusiona narrativa, diseño y tecnología emergente para crear experiencias inmersivas en cultura y turismo.",
  icons: {
    icon: "/images/simbolo-subito-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#08070A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${serif.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
