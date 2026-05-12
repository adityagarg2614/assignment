import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { connection } from "next/server";
import "./globals.css";

export const metadata: Metadata = {
  title: "Custom Greetings & Wishes",
  description: "Create personalized greeting cards with your photo and name.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();

  return (
    <ClerkProvider>
      <html lang="en" className="h-full antialiased">
        <body className="flex min-h-full flex-col">{children}</body>
      </html>
    </ClerkProvider>
  );
}
