import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "BetGen",
  description: "AI‑powered crash game journal",
  icons: {
    icon: "/BetGen_Icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white">
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
