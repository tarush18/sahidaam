import Link from "next/link";
import type { Metadata } from "next";
import { SahiDaamLogo } from "@/components/shared/logo";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F1DF] flex flex-col">
      <header className="px-4 py-5 sm:px-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <SahiDaamLogo />
        <Link href="/" className="text-sm font-semibold text-[#11392F] hover:underline">
          ← Back to Home
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        {children}
      </main>
    </div>
  );
}
