import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { Providers } from "@/store/Provider";
import { FirebaseAuthProvider } from "@/context/FirebaseAuthContext";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Cooking with Mony - Premium Recipe Courses",
  description: "Learn authentic Bengali and international cuisine from expert chefs. Premium cooking courses with certificates.",
  keywords: "cooking courses, recipe courses, Bengali cuisine, cooking classes, smart cooking",
  authors: [{ name: "Smart Cooking with Mony" }],
  openGraph: {
    title: "Smart Cooking with Mony",
    description: "Premium recipe courses from expert chefs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-primary antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={true}
          storageKey="smart-cooking-theme"
        >
          <LanguageProvider>
            <Providers>
              <FirebaseAuthProvider>
                {children}
                <Toaster position="top-right" richColors />
              </FirebaseAuthProvider>
            </Providers>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}