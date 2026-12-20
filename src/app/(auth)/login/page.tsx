"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info("Account access is currently unavailable.");
  };

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="sd-card p-6 sm:p-8 space-y-5">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold text-[#11392F]">Sign in to SahiDaam</h1>
          <p className="text-sm text-[#54665f]">
            Access your requests, reports and advisory conversations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password">Password</Label>
              <Link href="/forgot-password" className="text-xs font-medium text-[#11392F] hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full">Sign In</Button>
        </form>

        <p className="text-center text-xs text-[#54665f]">
          New here?{" "}
          <Link href="/register" className="font-semibold text-[#11392F] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
