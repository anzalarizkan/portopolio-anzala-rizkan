import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Anzala Rizkan — Web Developer & Creative Portfolio",
  description:
    "Portofolio web development, sistem informasi berbasis PHP/MySQL & CodeIgniter, serta kurasi visual dan branding digital.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${poppins.variable} font-sans bg-[#0a0a0c] text-zinc-100 antialiased selection:bg-amber-400/30 selection:text-amber-200`}
      >
        {children}
      </body>
    </html>
  );
}
