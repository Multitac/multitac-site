import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Multitac",
  description: "Тактичне спорядження від MultiTac",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <head>
        {/* ✅ Підключаємо наш шрифт */}
        <link
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          fontFamily: "'Unbounded', sans-serif",
          backgroundColor: "#f7f7f7",
          color: "#333",
          margin: 0,
          padding: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}
