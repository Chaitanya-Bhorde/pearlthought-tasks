 "use client";
import "./globals.css";
import Navbar from "../components/navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F8FAFC]">
        {/* <Navbar /> */}
        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}