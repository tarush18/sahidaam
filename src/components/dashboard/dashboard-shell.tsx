"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowLeft, Bell } from "lucide-react";
import { SahiDaamLogo } from "@/components/shared/logo";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;
}

export function DashboardShell({
  roleLabel,
  userLabel,
  accentLabel,
  navItems,
  children,
}: {
  roleLabel: string;
  userLabel: string;
  accentLabel?: string;
  navItems: SidebarNavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => {
    const basePaths = ["/customer", "/advisor", "/admin"];
    if (basePaths.includes(href)) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#f6f8f6] flex flex-col">
      <div className="flex flex-1 min-w-0">
        {/* Mobile Overlay */}
        {sidebarOpen ? (
          <div
            className="fixed inset-0 z-40 bg-[#0b261f]/45 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        ) : null}

        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex w-68 flex-col border-r border-[#1d4a3e] bg-[#11392F] text-white transition-transform duration-200 lg:static lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex h-[70px] items-center justify-between border-b border-[#1d4a3e] px-5">
            <SahiDaamLogo inverted href="/" />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1.5 text-[#D4ECE1] hover:bg-[#1a5143] lg:hidden cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-5 py-3.5 border-b border-[#1d4a3e]">
            <span className="inline-flex rounded-full bg-[#F3C755]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#F3C755]">
              {roleLabel}
            </span>
            <p className="mt-1.5 truncate text-sm font-medium text-white">{userLabel}</p>
            {accentLabel ? (
              <p className="text-[11px] text-[#b9d4c9]">{accentLabel}</p>
            ) : null}
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-[#F3C755] text-[#11392F] font-semibold"
                    : "text-[#d5e8df] hover:bg-[#1a5143] hover:text-white"
                )}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="shrink-0">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined ? (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                      isActive(item.href)
                        ? "bg-[#11392F] text-[#F3C755]"
                        : "bg-[#1e5c4c] text-[#D4ECE1]"
                    )}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>

          <div className="border-t border-[#1d4a3e] p-4 space-y-2 text-xs">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-[#D4ECE1] hover:bg-[#1a5143] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Public Site
            </Link>
            <div className="flex flex-wrap gap-2 px-3 pt-1 text-[11px] text-[#a7c6ba]">
              <Link href="/customer" className="hover:text-[#F3C755]">Customer</Link>
              <span>·</span>
              <Link href="/advisor" className="hover:text-[#F3C755]">Advisor</Link>
              <span>·</span>
              <Link href="/admin" className="hover:text-[#F3C755]">Admin</Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between gap-4 border-b border-[#e1e8e3] bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d5dfd9] text-[#11392F] hover:bg-[#EAF6F0] lg:hidden cursor-pointer"
                aria-label="Open sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#11392F]">{roleLabel}</p>
                <p className="hidden text-xs text-[#54665f] sm:block">
                  SahiDaam Advisory Workspace
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden rounded-full bg-[#EAF6F0] px-3 py-1 text-xs font-semibold text-[#11392F] sm:inline-flex">
                Demo Session
              </span>
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#dce4de] bg-[#fcfaf4] text-[#11392F]"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
              </span>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-full">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
