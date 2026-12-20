"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Trash2, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/format";

interface CompareProduct {
  id: string;
  brand: string;
  model: string;
  price: string;
  warranty: string;
  features: Record<string, string>;
}

const DEFAULT_FEATURES = [
  "Build / Durability",
  "Battery / Energy Rating",
  "Service Centre Reach",
  "Key Strength",
];

export function ProductComparisonTool() {
  const [usage, setUsage] = useState("");
  const [featureLabels, setFeatureLabels] = useState<string[]>(DEFAULT_FEATURES);
  const [newFeature, setNewFeature] = useState("");
  const [products, setProducts] = useState<CompareProduct[]>([
    {
      id: "p-1",
      brand: "",
      model: "Option A (Enter model)",
      price: "",
      warranty: "1 year standard",
      features: {},
    },
    {
      id: "p-2",
      brand: "",
      model: "Option B (Enter model)",
      price: "",
      warranty: "1 year standard",
      features: {},
    },
  ]);

  const addProduct = () => {
    if (products.length >= 4) return;
    setProducts((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        brand: "",
        model: `Option ${String.fromCharCode(65 + prev.length)}`,
        price: "",
        warranty: "",
        features: {},
      },
    ]);
  };

  const removeProduct = (id: string) => {
    if (products.length <= 2) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProduct = (id: string, field: keyof Omit<CompareProduct, "id" | "features">, value: string) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const updateFeature = (id: string, feature: string, value: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, features: { ...p.features, [feature]: value } } : p
      )
    );
  };

  const addFeatureRow = () => {
    const trimmed = newFeature.trim();
    if (!trimmed || featureLabels.includes(trimmed)) return;
    setFeatureLabels((prev) => [...prev, trimmed]);
    setNewFeature("");
  };

  const numericPrices = products
    .map((p) => Number(p.price))
    .filter((n) => Number.isFinite(n) && n > 0);
  const priceSpread =
    numericPrices.length >= 2
      ? Math.max(...numericPrices) - Math.min(...numericPrices)
      : null;

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-2.5 rounded-2xl border border-[#dce6e0] bg-[#EAF6F0] p-4 text-xs leading-relaxed text-[#11392F]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          Enter your own shortlisted quotes and specifications below. This interactive tool intentionally does <strong>not</strong> invent market prices or issue automated expert verdicts.
        </span>
      </div>

      {/* Usage Requirements */}
      <div className="sd-card p-6 space-y-2.5">
        <Label htmlFor="usage-notes">Your Usage Requirements & Priorities</Label>
        <Textarea
          id="usage-notes"
          rows={3}
          value={usage}
          onChange={(e) => setUsage(e.target.value)}
          placeholder="Example: Everyday phone for parents, long battery life, loud speaker, easy service support in Jaipur..."
        />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-[#11392F]">Side-by-Side Comparison</h2>
          <Badge variant="mint">{products.length} / 4 options</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={addProduct} disabled={products.length >= 4}>
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
          <Button asChild size="sm">
            <Link href="/ask?service=product-comparison">
              Ask an Advisor to Review
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="sd-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#e1e8e3] bg-[#F7F1DF]">
                <th className="w-48 p-4 text-xs font-bold uppercase tracking-wide text-[#11392F]">
                  Attribute
                </th>
                {products.map((product, index) => (
                  <th key={product.id} className="p-4 align-top">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#11392F]">
                        Product {index + 1}
                      </span>
                      {products.length > 2 ? (
                        <button
                          type="button"
                          onClick={() => removeProduct(product.id)}
                          aria-label="Remove product"
                          className="rounded p-1 text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebf0ec]">
              <tr>
                <td className="p-4 font-semibold text-[#11392F]">Brand</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <Input
                      value={p.brand}
                      onChange={(e) => updateProduct(p.id, "brand", e.target.value)}
                      placeholder="Brand name"
                      className="h-9"
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#11392F]">Model</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <Input
                      value={p.model}
                      onChange={(e) => updateProduct(p.id, "model", e.target.value)}
                      placeholder="Model name"
                      className="h-9"
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#11392F]">Quoted Price (₹)</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <Input
                      type="number"
                      min="0"
                      value={p.price}
                      onChange={(e) => updateProduct(p.id, "price", e.target.value)}
                      placeholder="Enter quoted ₹"
                      className="h-9"
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#11392F]">Warranty Terms</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <Input
                      value={p.warranty}
                      onChange={(e) => updateProduct(p.id, "warranty", e.target.value)}
                      placeholder="e.g. 1 yr + 5 yr motor"
                      className="h-9"
                    />
                  </td>
                ))}
              </tr>

              {featureLabels.map((feat) => (
                <tr key={feat}>
                  <td className="p-4 font-medium text-[#3b4e47]">{feat}</td>
                  {products.map((p) => (
                    <td key={p.id} className="p-3">
                      <Input
                        value={p.features[feat] ?? ""}
                        onChange={(e) => updateFeature(p.id, feat, e.target.value)}
                        placeholder="Add note..."
                        className="h-9"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Feature Row */}
        <div className="flex flex-col gap-3 border-t border-[#e1e8e3] bg-[#fafcf9] p-4 sm:flex-row sm:items-center">
          <Input
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            placeholder="Add custom comparison row (e.g. RAM upgrade slot, screen cost)..."
            className="h-9 sm:max-w-md"
          />
          <Button type="button" size="sm" variant="outline" onClick={addFeatureRow}>
            <Plus className="h-3.5 w-3.5" />
            Add Feature Row
          </Button>
        </div>
      </div>

      {/* Price Difference Summary */}
      {priceSpread !== null ? (
        <div className="rounded-2xl border border-[#e7debf] bg-[#FDF6DF] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wide text-[#7c5d12]">
              Entered Price Spread (Frontend Calculation)
            </p>
            <p className="text-sm text-[#11392F]">
              Difference between your lowest and highest entered quotes:{" "}
              <strong>{formatINR(priceSpread)}</strong>
            </p>
          </div>
          <Button asChild size="sm">
            <Link href="/ask?service=product-comparison">Request Independent Opinion</Link>
          </Button>
        </div>
      ) : null}
    </div>
  );
}
