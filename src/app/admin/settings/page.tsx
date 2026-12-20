"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/site";

export default function AdminSettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Platform Settings (Configurable Preview)</h1>
        <p className="text-sm text-[#54665f]">
          Edit source defaults in <code>src/config/site.ts</code> before production deployment.
        </p>
      </div>
      <form
        className="sd-card p-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Demo settings preview saved (no server write).");
        }}
      >
        <div className="space-y-1.5">
          <Label>Brand Name</Label>
          <Input defaultValue={siteConfig.brandName} />
        </div>
        <div className="space-y-1.5">
          <Label>Public Support Email Placeholder</Label>
          <Input defaultValue={siteConfig.contact.email} />
        </div>
        <div className="space-y-1.5">
          <Label>Support Phone Placeholder</Label>
          <Input defaultValue={siteConfig.contact.phoneLabel} />
        </div>
        <Button type="submit">Save Demo Configuration</Button>
      </form>
    </div>
  );
}
