import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("x-forwarded-host") ?? incoming.get("host") ?? "localhost:3000";
  const protocol = incoming.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const title = "Kiro SDD Field Guide — Guia completo em português";
  const description = "Domine o Kiro IDE e Spec-Driven Development: specs, steering, hooks, skills, powers, agentes, MCP e toda a anatomia da pasta .kiro.";
  return {
    metadataBase: base,
    title,
    description,
    applicationName: "Kiro SDD Field Guide",
    openGraph: { title, description, type: "website", locale: "pt_BR", images: [{ url: new URL("/og.png", base), width: 1731, height: 909, alt: "Kiro SDD Field Guide — da intenção ao código verificável" }] },
    twitter: { card: "summary_large_image", title, description, images: [new URL("/og.png", base)] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
