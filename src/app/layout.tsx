import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/common/SmoothScrollProvider";
import { ThemeProvider } from "@/components/common/ThemeProvider";

export const metadata: Metadata = {
  title: "Sahil Sharma | Full Stack Developer",
  description:
    "Portfolio of Sahil Sharma — Full Stack & React Native Developer building production-ready web and mobile applications.",
};

export const viewport: Viewport = {
  themeColor: "#080b09",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning>
      <body className="antialiased bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen transition-colors duration-300 selection:bg-[var(--accent-lime)]/30 selection:text-[var(--text-primary)]">
        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main className="relative z-10 w-full overflow-hidden">
              {children}
            </main>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
