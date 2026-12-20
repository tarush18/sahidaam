"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const [done, setDone] = useState(false);

  return (
    <div className="w-full max-w-md">
      <div className="sd-card p-6 sm:p-8 space-y-5">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold text-[#11392F]">Create a SahiDaam account</h1>
          <p className="text-sm text-[#54665f]">
            Create your account to manage advisory requests and reports.
          </p>
        </div>

        {done ? (
          <div className="rounded-xl bg-[#EAF6F0] p-5 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#11392F]" />
            <p className="text-sm font-semibold text-[#11392F]">Account details received</p>
            <Button asChild className="w-full">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="reg-name">Full Name</Label>
              <Input id="reg-name" placeholder="Your name" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reg-email">Email Address</Label>
              <Input id="reg-email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reg-city">City</Label>
              <Input id="reg-city" placeholder="e.g. Jaipur" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reg-pass">Password</Label>
              <Input id="reg-pass" type="password" placeholder="Min 6 characters" minLength={6} required />
            </div>
            <Button type="submit" className="w-full">Create Account</Button>
          </form>
        )}

        <p className="text-center text-xs text-[#54665f]">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-[#11392F] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
