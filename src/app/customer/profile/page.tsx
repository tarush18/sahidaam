"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";

export default function CustomerProfilePage() {
  const [name, setName] = useState("Aarav Sharma (Demo)");
  const [city, setCity] = useState("Jaipur");
  const [lang, setLang] = useState("hi");

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Profile Settings (Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Changes apply only inside this demonstration preview. No personal data is saved to a server or localStorage.
        </p>
      </div>
      <form
        className="sd-card p-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Demo profile settings updated in preview only.");
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="cp-name">Display Name</Label>
          <Input id="cp-name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cp-city">City</Label>
          <Input id="cp-city" value={city} onChange={(e) => setCity(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cp-lang">Preferred Language</Label>
          <SelectNative id="cp-lang" value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">Hindi (हिंदी)</option>
          </SelectNative>
        </div>
        <Button type="submit">Save Demo Preferences</Button>
      </form>
    </div>
  );
}
