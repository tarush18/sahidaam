"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="w-full max-w-md">
      <div className="sd-card p-6 sm:p-8 space-y-5">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold text-[#11392F]">Reset password</h1>
          <p className="text-sm text-[#54665f]">
            Enter your account email to continue with password recovery.
          </p>
        </div>

        {sent ? (
          <div className="rounded-xl bg-[#EAF6F0] p-5 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#11392F]" />
            <p className="text-sm font-semibold text-[#11392F]">
              If an account matches this email, password reset instructions will be available.
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/login">Back to Sign In</Link>
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="fp-email">Email Address</Label>
              <Input id="fp-email" type="email" placeholder="you@example.com" required />
            </div>
            <Button type="submit" className="w-full">Continue</Button>
          </form>
        )}
      </div>
    </div>
  );
}
