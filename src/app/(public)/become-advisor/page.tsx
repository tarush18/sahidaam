"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { useLocale } from "@/hooks/use-locale";

const advisorSchema = z.object({
  name: z.string().min(2, "Required"),
  email: z.string().email("Enter a valid email"),
  city: z.string().min(2, "Required"),
  specialty: z.string().min(1, "Select primary area"),
  experience: z.string().min(10, "Briefly describe your background"),
  independenceConfirmed: z.boolean().refine((v) => v === true, {
    message: "Please acknowledge the conflict-of-interest principle",
  }),
});

type AdvisorValues = z.infer<typeof advisorSchema>;

export default function BecomeAdvisorPage() {
  const { locale } = useLocale();
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdvisorValues>({
    resolver: zodResolver(advisorSchema),
    defaultValues: { specialty: "Home Appliances", independenceConfirmed: false },
  });

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "सलाहकार बनें" : "Become an Advisor"}
        title={
          locale === "hi"
            ? "उपभोक्ताओं की स्वतंत्र रूप से मदद करने में जुड़ें"
            : "Join as an independent consumer advisor"
        }
        subtitle={
          locale === "hi"
            ? "केवल उन अनुभवी लोगों के लिए जो बिना किसी ब्रांड या कमीशन दबाव के निष्पक्ष सलाह देना चाहते हैं।"
            : "Designed for experienced practitioners willing to guide Indian households transparently without vendor commissions or sales agendas."
        }
      />

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="sd-card p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3 rounded-xl bg-[#EAF6F0] p-4 text-sm text-[#11392F]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              {locale === "hi"
                ? "अपना अनुभव और विशेषज्ञता साझा करके सलाहकार बनने के लिए आवेदन करें।"
                : "Share your experience and expertise to apply as a SahiDaam advisor."}
            </p>
          </div>

          {done ? (
            <div className="rounded-2xl border border-[#b9decb] bg-[#EAF6F0] p-6 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#11392F]" />
              <h2 className="text-lg font-bold text-[#11392F]">Application Received</h2>
              <p className="text-sm text-[#495c55]">
                Your application details are ready for the advisor verification process.
              </p>
              <Button variant="outline" onClick={() => setDone(false)}>Reset Form</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(() => setDone(true))} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="adv-name">Full Name</Label>
                  <Input id="adv-name" {...register("name")} />
                  {errors.name ? <p className="text-xs text-red-700">{errors.name.message}</p> : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="adv-email">Email</Label>
                  <Input id="adv-email" type="email" {...register("email")} />
                  {errors.email ? <p className="text-xs text-red-700">{errors.email.message}</p> : null}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="adv-city">City</Label>
                  <Input id="adv-city" {...register("city")} />
                  {errors.city ? <p className="text-xs text-red-700">{errors.city.message}</p> : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="adv-spec">Primary Specialty</Label>
                  <SelectNative id="adv-spec" {...register("specialty")}>
                    <option value="Home Appliances">Home Appliances (AC, Fridge, Washer, RO)</option>
                    <option value="Consumer Electronics">Consumer Electronics (Phones, Laptops, TV)</option>
                    <option value="Vehicles">Cars & Two-Wheelers</option>
                    <option value="Electrical Services">Electrical Quotations</option>
                  </SelectNative>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="adv-exp">Relevant Practical Experience</Label>
                <Textarea id="adv-exp" rows={4} {...register("experience")} placeholder="Describe your background and categories you understand well..." />
                {errors.experience ? <p className="text-xs text-red-700">{errors.experience.message}</p> : null}
              </div>
              <label className="flex items-start gap-2.5 text-sm text-[#394d46] cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-[#11392F] accent-[#11392F]"
                  {...register("independenceConfirmed")}
                />
                <span>
                  I confirm I understand SahiDaam&apos;s independent advisory principle (no hidden vendor commissions or product pushing).
                </span>
              </label>
              {errors.independenceConfirmed ? (
                <p className="text-xs text-red-700">{errors.independenceConfirmed.message}</p>
              ) : null}
              <Button type="submit">Submit Demo Application</Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
