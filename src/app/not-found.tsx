import Link from "next/link";
import { SahiDaamLogo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F7F1DF] flex flex-col items-center justify-center px-4 text-center">
      <SahiDaamLogo variant="stacked" className="mb-8" />
      <p className="text-sm font-bold uppercase tracking-widest text-[#1d5e4d]">404 Error</p>
      <h1 className="mt-2 text-3xl font-bold text-[#11392F] sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4f615a]">
        The link you followed may have moved or no longer exists. Return to the homepage to explore SahiDaam.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline" className="bg-white">
          <Link href="/services">Explore Services</Link>
        </Button>
      </div>
    </div>
  );
}
