"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { WhatsAppIcon } from "@/components/shared/whatsapp-float";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { useLocale } from "@/hooks/use-locale";
import { useMockStore } from "@/hooks/use-mock-store";
import { formatWhatsAppDisplay, getWhatsAppUrl } from "@/lib/whatsapp";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  topic: z.string().min(1, "Select a topic"),
  message: z.string().min(10, "Please share at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { locale } = useLocale();
  const { addDemoEnquiry } = useMockStore();
  const [submitted, setSubmitted] = useState(false);
  const whatsappHref = getWhatsAppUrl(
    locale === "hi"
      ? "नमस्ते SahiDaam! मुझे एक सवाल / सुझाव साझा करना है।"
      : "Namaste SahiDaam! I have a question about your independent advisory."
  );
  const whatsappPhone = formatWhatsAppDisplay();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic: "General Question" },
  });

  const onSubmit = (values: ContactFormValues) => {
    addDemoEnquiry({
      id: `enq-${crypto.randomUUID()}`,
      name: `${values.name} (Demo)`,
      email: values.email,
      topic: values.topic,
      message: values.message,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: "new",
      isDemoData: true,
    });
    setSubmitted(true);
    toast.success("Enquiry details received.");
    reset();
  };

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "संपर्क करें" : "Contact Us"}
        title={locale === "hi" ? "SahiDaam से संपर्क करें" : "Get in touch with SahiDaam"}
        subtitle={
          locale === "hi"
            ? "कोई सामान्य प्रश्न, सुझाव या प्रतिक्रिया हमारे साथ साझा करें।"
            : "Have a general question, feedback or content suggestion? Share it with us."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {whatsappHref ? (
            <div className="lg:col-span-4 space-y-4">
              <div className="sd-card p-6 bg-[#EAF6F0] border-[#c4dfd1] space-y-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366] text-white">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold text-[#11392F]">
                    {locale === "hi" ? "सीधे WhatsApp पर पूछें" : "Chat on WhatsApp Business"}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#3f544c]">
                    {locale === "hi"
                      ? "बिल की फ़ोटो, रिपेयर कोटेशन या खरीद सवाल सीधे WhatsApp पर भेजें।"
                      : "Send your quotation photo, repair bill or buying doubt directly on WhatsApp."}
                  </p>
                  
                </div>
                <Button asChild className="w-full bg-[#11392F] hover:bg-[#0b261f]">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    {locale === "hi" ? "WhatsApp चैट खोलें" : "Open WhatsApp Chat"}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <p className="text-[11px] text-[#4c625a]">
                  {locale === "hi"
                    ? "हम आपको स्पैम नहीं करते — केवल आपके अनुरोध पर जवाब देते हैं।"
                    : "We don’t spam you — we reply only to your request."}
                </p>
              </div>
            </div>
          ) : null}

          <div className={whatsappHref ? "lg:col-span-8" : "lg:col-span-12"}>
            <div className="sd-card p-6 sm:p-8 space-y-6">
              {submitted ? (
                <div className="rounded-2xl border border-[#b9decb] bg-[#EAF6F0] p-6 space-y-3 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#11392F]" />
                  <h3 className="text-lg font-bold text-[#11392F]">
                    {locale === "hi" ? "संदेश प्राप्त हुआ" : "Enquiry Received"}
                  </h3>
                  <p className="text-sm text-[#43564f]">
                    {locale === "hi"
                      ? "आपकी जानकारी दर्ज कर ली गई है। हमारी टीम उपलब्ध होने पर इसे देखेगी।"
                      : "Your enquiry details have been recorded for review."}
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    {locale === "hi" ? "एक और संदेश लिखें" : "Send another message"}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name">{locale === "hi" ? "नाम" : "Full Name"}</Label>
                      <Input id="contact-name" {...register("name")} placeholder="e.g. Rohan Mehta" />
                      {errors.name ? <p className="text-xs text-red-700">{errors.name.message}</p> : null}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-email">{locale === "hi" ? "ईमेल" : "Email Address"}</Label>
                      <Input id="contact-email" type="email" {...register("email")} placeholder="you@example.com" />
                      {errors.email ? <p className="text-xs text-red-700">{errors.email.message}</p> : null}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-topic">{locale === "hi" ? "विषय" : "Topic"}</Label>
                    <SelectNative id="contact-topic" {...register("topic")}>
                      <option value="General Question">General Question</option>
                      <option value="Content Suggestion">Content Suggestion</option>
                      <option value="Become an Advisor">Become an Advisor</option>
                      <option value="Feedback">Feedback</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message">{locale === "hi" ? "संदेश" : "Message"}</Label>
                    <Textarea id="contact-message" rows={5} {...register("message")} placeholder="How can we help?" />
                    {errors.message ? <p className="text-xs text-red-700">{errors.message.message}</p> : null}
                  </div>
                  <Button type="submit" className="w-full sm:w-auto">
                    {locale === "hi" ? "डेमो संदेश सबमिट करें" : "Submit Demo Message"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
