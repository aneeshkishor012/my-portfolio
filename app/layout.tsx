import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./blog/blog.css";
import Providers from "./providers";
import Header from "./components/Header";
import Animations from "./components/Animations";

const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });

const description =
  "Aneesh Kishor K is a Software Engineer working with React, TypeScript, Next.js and React Native, building responsive applications, real-time dashboards and manufacturing software.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Aneesh Kishor K | Software Engineer & MES Developer",
  description,
  openGraph: { title: "Aneesh Kishor K | Software Engineer & MES Developer", description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Animations />
        </Providers>
      </body>
    </html>
  );
}
