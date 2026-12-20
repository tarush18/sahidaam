"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { mockAdvisors } from "@/mocks/advisors";
import { mockCustomers } from "@/mocks/customers";
import { mockRequests } from "@/mocks/requests";
import {
  mockContactEnquiries,
  mockFeedbackItems,
  mockNotifications,
  mockPricingTiers,
} from "@/mocks/admin";
import type {
  AdviceReport,
  AdvisorProfile,
  AdvisoryRequest,
  CaseMessage,
  ContactEnquiry,
  CustomerProfile,
  FeedbackItem,
  NotificationItem,
  PricingTier,
  RequestStatus,
} from "@/types";

interface MockStoreContextValue {
  requests: AdvisoryRequest[];
  customers: CustomerProfile[];
  advisors: AdvisorProfile[];
  notifications: NotificationItem[];
  enquiries: ContactEnquiry[];
  feedback: FeedbackItem[];
  pricingTiers: PricingTier[];
  addDemoRequest: (req: AdvisoryRequest) => void;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  assignAdvisor: (requestId: string, advisorId: string) => void;
  addCaseMessage: (requestId: string, message: CaseMessage) => void;
  saveAdviceReport: (requestId: string, report: AdviceReport) => void;
  updateAdvisorVerification: (advisorId: string, status: AdvisorProfile["verificationStatus"]) => void;
  updateAdvisorAvailability: (advisorId: string, availability: AdvisorProfile["availability"]) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: NotificationItem["role"]) => void;
  updateEnquiryStatus: (id: string, status: ContactEnquiry["status"]) => void;
  updatePricingTier: (id: string, updates: Partial<PricingTier>) => void;
  addDemoEnquiry: (enquiry: ContactEnquiry) => void;
}

const MockStoreContext = createContext<MockStoreContextValue | undefined>(undefined);

/**
 * In-memory demo store for frontend interactivity only.
 * Intentionally avoids storing personal data in localStorage or calling any backend API.
 */
export function MockStoreProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<AdvisoryRequest[]>(mockRequests);
  const [customers] = useState<CustomerProfile[]>(mockCustomers);
  const [advisors, setAdvisors] = useState<AdvisorProfile[]>(mockAdvisors);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>(mockContactEnquiries);
  const [feedback] = useState<FeedbackItem[]>(mockFeedbackItems);
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>(mockPricingTiers);

  const value = useMemo<MockStoreContextValue>(
    () => ({
      requests,
      customers,
      advisors,
      notifications,
      enquiries,
      feedback,
      pricingTiers,
      addDemoRequest: (req) => setRequests((prev) => [req, ...prev]),
      updateRequestStatus: (id, status) =>
        setRequests((prev) =>
          prev.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status,
                  updatedAt: new Date().toISOString().slice(0, 10),
                }
              : r
          )
        ),
      assignAdvisor: (requestId, advisorId) => {
        const adv = advisors.find((a) => a.id === advisorId);
        if (!adv) return;
        setRequests((prev) =>
          prev.map((r) =>
            r.id === requestId
              ? {
                  ...r,
                  advisorId: adv.id,
                  advisorName: adv.name,
                  status: r.status === "submitted" ? "advisor_assigned" : r.status,
                  updatedAt: new Date().toISOString().slice(0, 10),
                }
              : r
          )
        );
      },
      addCaseMessage: (requestId, message) =>
        setRequests((prev) =>
          prev.map((r) =>
            r.id === requestId ? { ...r, messages: [...r.messages, message] } : r
          )
        ),
      saveAdviceReport: (requestId, report) =>
        setRequests((prev) =>
          prev.map((r) =>
            r.id === requestId
              ? {
                  ...r,
                  report,
                  status: report.status === "published" ? "report_ready" : r.status,
                  updatedAt: report.updatedAt,
                }
              : r
          )
        ),
      updateAdvisorVerification: (advisorId, verificationStatus) =>
        setAdvisors((prev) =>
          prev.map((a) => (a.id === advisorId ? { ...a, verificationStatus } : a))
        ),
      updateAdvisorAvailability: (advisorId, availability) =>
        setAdvisors((prev) =>
          prev.map((a) => (a.id === advisorId ? { ...a, availability } : a))
        ),
      markNotificationRead: (id) =>
        setNotifications((prev) =>
          prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        ),
      markAllNotificationsRead: (role) =>
        setNotifications((prev) =>
          prev.map((n) => (n.role === role ? { ...n, read: true } : n))
        ),
      updateEnquiryStatus: (id, status) =>
        setEnquiries((prev) =>
          prev.map((e) => (e.id === id ? { ...e, status } : e))
        ),
      updatePricingTier: (id, updates) =>
        setPricingTiers((prev) =>
          prev.map((tier) => (tier.id === id ? { ...tier, ...updates } : tier))
        ),
      addDemoEnquiry: (enquiry) =>
        setEnquiries((prev) => [enquiry, ...prev]),
    }),
    [requests, customers, advisors, notifications, enquiries, feedback, pricingTiers]
  );

  return (
    <MockStoreContext.Provider value={value}>{children}</MockStoreContext.Provider>
  );
}

export function useMockStore() {
  const ctx = useContext(MockStoreContext);
  if (!ctx) {
    throw new Error("useMockStore must be used within MockStoreProvider");
  }
  return ctx;
}
