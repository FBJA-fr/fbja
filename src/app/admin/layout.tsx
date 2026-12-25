import type { Metadata } from "next";
import { Anek_Bangla, Libre_Franklin } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { isAdmin } from "@/lib/admin";
import { contentTypes } from "@/lib/contentTypes";
import { logout } from "./actions";
import "../globals.css";

const franklin = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin"] });
const anek = Anek_Bangla({ variable: "--font-anek", subsets: ["bengali"], preload: false });

export const metadata: Metadata = { title: "FBJA Admin", robots: { index: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const signedIn = await isAdmin();
  return (
    <html lang="en" className={`${franklin.variable} ${anek.variable} antialiased`}>
      <body className="text-ink">
        {signedIn && (
          <header className="bg-navy text-white">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 px-4 py-2">
              <nav aria-label="Content" className="flex flex-1 flex-wrap gap-x-5">
                {Object.entries(contentTypes).map(([type, { label }]) => (
                  <Link key={type} href={`/admin/${type}`} className="inline-flex min-h-11 items-center font-semibold hover:underline">
                    {label}
                  </Link>
                ))}
              </nav>
              <form action={logout}>
                <button className="min-h-11 cursor-pointer hover:underline">Sign out</button>
              </form>
            </div>
          </header>
        )}
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
