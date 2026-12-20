"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, Clock, UserCheck, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  adminCategoryChartData,
  adminServiceChartData,
  adminTrendChartData,
} from "@/mocks/admin";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdminDashboardPage() {
  const { customers, requests, advisors } = useMockStore();
  const pendingCount = requests.filter((r) =>
    ["submitted", "under_review", "advisor_assigned", "consultation_scheduled"].includes(r.status)
  ).length;
  const completedCount = requests.filter((r) => r.status === "completed").length;
  const availableAdvisors = advisors.filter((a) => a.availability === "available").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#11392F]">Admin Dashboard (Mock Analytics)</h1>
          <p className="text-sm text-[#54665f]">
            Demonstration metrics and charts illustrating platform operations — not real customer volume.
          </p>
        </div>
        <Badge variant="gold">Demo Statistics Only</Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Demo Customers", value: customers.length, icon: Users, bg: "bg-[#EAF6F0]" },
          { label: "Pending Requests", value: pendingCount, icon: Clock, bg: "bg-[#FDF6DF]" },
          { label: "Completed Requests", value: completedCount, icon: CheckCircle2, bg: "bg-[#D4ECE1]" },
          { label: "Available Advisors", value: availableAdvisors, icon: UserCheck, bg: "bg-[#e8f2fd]" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="sd-card p-5 flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-[#54665f]">{kpi.label}</p>
                <p className="mt-1.5 text-2xl font-bold text-[#11392F]">{kpi.value}</p>
              </div>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-[#11392F] ${kpi.bg}`}>
                <Icon className="h-5 w-5" />
              </span>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="sd-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#11392F]">Category-wise Enquiries (Mock)</h2>
            <Badge variant="cream">Bar Chart</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminCategoryChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ebe6" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#4a5d56" }} />
                <YAxis tick={{ fontSize: 12, fill: "#4a5d56" }} />
                <Tooltip />
                <Bar dataKey="enquiries" fill="#11392F" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="sd-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#11392F]">Service-wise Enquiries (Mock)</h2>
            <Badge variant="cream">Bar Chart</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminServiceChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ebe6" />
                <XAxis type="number" tick={{ fontSize: 12, fill: "#4a5d56" }} />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12, fill: "#4a5d56" }} />
                <Tooltip />
                <Bar dataKey="count" fill="#F3C755" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="sd-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#11392F]">Pending vs Completed Requests Trend (Mock)</h2>
          <Badge variant="mint">Illustrative 6-month preview</Badge>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={adminTrendChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4ebe6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#4a5d56" }} />
              <YAxis tick={{ fontSize: 12, fill: "#4a5d56" }} />
              <Tooltip />
              <Line type="monotone" dataKey="completed" stroke="#11392F" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="pending" stroke="#d9aa33" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
