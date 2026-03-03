import localFont from "next/font/local";
import "./globals.css";
import { getServerSession } from "next-auth";
import { Toaster } from "@/components/ui/sonner";
import { authOptions } from "@/lib/authOptions";
import SessionProvider from "@/providers/session-provider";
import { CantonWalletProvider } from "@/providers/canton-wallet-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-100`}
      >
        <SessionProvider session={session}>
          <CantonWalletProvider>
            <main>{children}</main>
            <Toaster />
          </CantonWalletProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
