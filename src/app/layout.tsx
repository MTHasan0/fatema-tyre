
import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";



const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Fatema Tyre House",
  description: "Your trusted partner for quality tyres and exceptional service.",
  keywords: ["tyres", "automotive", "service", "quality", "safety"],
  icons: {
    icon: "../../public/vercel.svg"
  }
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} antialiased relative `}
      >

        <div className=" absolute top-0 z-50 w-full ">
          <Navbar></Navbar>
        </div>

        <main className="absolute w-full bg-white">{children}</main>
      </body>
    </html>
  );
}
