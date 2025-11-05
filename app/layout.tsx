// app/layout.tsx (App Router)
import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Sabdho Cathur Kuncoro | Frontend Developer",
  description:
    "Portfolio of Sabdho Cathur Kuncoro - React Native, Flutter, React.js, Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
