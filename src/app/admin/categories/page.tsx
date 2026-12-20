"use client";

import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Badge } from "@/components/ui/badge";
import { mockCategories } from "@/mocks/categories";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Categories Management (Demo)</h1>
        <p className="text-sm text-[#54665f]">Read-only preview of configured bilingual product categories.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockCategories.map((c) => (
          <div key={c.id} className="sd-card p-5 flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F0] text-[#11392F]">
              <DynamicIcon name={c.icon} className="h-5 w-5" />
            </span>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-[#11392F]">{c.title.en}</p>
                <Badge variant="green">Active</Badge>
              </div>
              <p className="text-xs text-[#54665f]">{c.title.hi}</p>
              <p className="text-[11px] uppercase text-[#6e817a]">{c.group}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
