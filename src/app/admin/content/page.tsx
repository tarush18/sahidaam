"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockArticles } from "@/mocks/articles";

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Content Management (Demo)</h1>
        <p className="text-sm text-[#54665f]">Buying guides, repair guides, awareness posts and Instagram reel placeholder slots.</p>
      </div>
      <div className="sd-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-[#e4ebe6] bg-[#f7faf8] text-[#4f635b]">
              <tr>
                <th className="px-5 py-3.5">Title</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5 text-right">Preview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ee]">
              {mockArticles.map((art) => (
                <tr key={art.id}>
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-[#11392F]">{art.title.en}</p>
                    <p className="text-[#54665f]">{art.title.hi}</p>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant="cream">{art.type.replace("_", " ")}</Badge>
                  </td>
                  <td className="px-5 py-4">{art.categorySlug}</td>
                  <td className="px-5 py-4 text-right">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/guides/${art.slug}`}>Open</Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
