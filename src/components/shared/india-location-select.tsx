"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { City, State } from "country-state-city";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";

const OTHER_CITY_VALUE = "__other__";

interface SearchableOption {
  value: string;
  label: string;
}

function SearchableDropdown({
  id,
  options,
  value,
  onSelect,
  onCloseBlur,
  placeholder,
  searchPlaceholder,
  disabled = false,
  hasError = false,
  extraOption,
}: {
  id: string;
  options: SearchableOption[];
  value: string;
  onSelect: (val: string) => void;
  onCloseBlur?: () => void;
  placeholder: string;
  searchPlaceholder: string;
  disabled?: boolean;
  hasError?: boolean;
  extraOption?: SearchableOption;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selectedLabel =
    extraOption && value === extraOption.value
      ? extraOption.label
      : options.find((o) => o.value === value)?.label ?? "";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options.slice(0, 80);
    return options.filter((o) => o.label.toLowerCase().includes(q)).slice(0, 80);
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => searchRef.current?.focus());

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setQuery("");
        onCloseBlur?.();
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setQuery("");
        onCloseBlur?.();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open, onCloseBlur]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          if (disabled) return;
          setOpen((prev) => {
            if (prev) onCloseBlur?.();
            return !prev;
          });
        }}
        className={cn(
          "flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-[#cfd9d3] bg-white px-3.5 py-2 text-left text-sm transition-colors cursor-pointer disabled:cursor-not-allowed disabled:bg-[#f4f7f5] disabled:text-[#869790]",
          open && "border-[#11392F] ring-2 ring-[#11392F]/10",
          hasError &&
            "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
        )}
      >
        <span
          className={cn(
            "truncate",
            selectedLabel ? "text-[#16241f]" : "text-[#7a8b84]"
          )}
        >
          {selectedLabel || placeholder}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-[#54665f] transition-transform duration-150",
            open && "rotate-180"
          )}
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-1.5 overflow-hidden rounded-xl border border-[#cfd9d3] bg-white shadow-xl"
        >
          {/* Pinned Search Box */}
          <div className="flex items-center gap-2 border-b border-[#e8efea] bg-[#f8fbf9] px-3 py-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#667972]" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-xs text-[#16241f] placeholder:text-[#7a8b84] focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="rounded p-0.5 text-[#667972] hover:bg-[#e3ede7] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          {/* Compact Scrollable Results List */}
          <div className="max-h-52 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-3 text-center text-xs text-[#6e8079]">
                No match found
              </p>
            ) : (
              filtered.map((opt) => {
                const active = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onSelect(opt.value);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer",
                      active
                        ? "bg-[#EAF6F0] font-semibold text-[#11392F]"
                        : "text-[#293d37] hover:bg-[#f2f8f5]"
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {active ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#11392F]" />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>

          {extraOption ? (
            <div className="border-t border-[#e8efea] bg-[#fcfaf4] p-1">
              <button
                type="button"
                role="option"
                aria-selected={value === extraOption.value}
                onClick={() => {
                  onSelect(extraOption.value);
                  setOpen(false);
                  setQuery("");
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-[#11392F] hover:bg-[#EAF6F0] cursor-pointer",
                  value === extraOption.value && "bg-[#EAF6F0] font-semibold"
                )}
              >
                <span>{extraOption.label}</span>
                {value === extraOption.value ? (
                  <Check className="h-3.5 w-3.5 shrink-0" />
                ) : null}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

interface IndiaLocationSelectProps {
  idPrefix?: string;
  required?: boolean;
  value: string;
  onChange: (formattedCityState: string) => void;
  showError?: boolean;
  stateError?: string;
  cityError?: string;
}

export function IndiaLocationSelect({
  idPrefix = "loc",
  required = true,
  value,
  onChange,
  showError = false,
  stateError,
  cityError,
}: IndiaLocationSelectProps) {
  const { locale } = useLocale();

  const states = useMemo(
    () =>
      State.getStatesOfCountry("IN").sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    []
  );

  const stateOptions = useMemo<SearchableOption[]>(
    () => states.map((s) => ({ value: s.isoCode, label: s.name })),
    [states]
  );

  const [selectedStateCode, setSelectedStateCode] = useState(() => {
    if (!value) return "";
    const stateName = value.split(",")[1]?.trim();
    if (!stateName) return "";
    return (
      states.find((s) => s.name.toLowerCase() === stateName.toLowerCase())
        ?.isoCode ?? ""
    );
  });

  const [selectedCity, setSelectedCity] = useState(() => {
    if (!value) return "";
    return value.split(",")[0]?.trim() ?? "";
  });

  const [customCity, setCustomCity] = useState("");
  const [stateTouched, setStateTouched] = useState(false);
  const [cityTouched, setCityTouched] = useState(false);

  const cities = useMemo(() => {
    if (!selectedStateCode) return [];
    const seen = new Set<string>();
    return City.getCitiesOfState("IN", selectedStateCode)
      .filter((c) => {
        const key = c.name.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedStateCode]);

  const cityOptions = useMemo<SearchableOption[]>(
    () => cities.map((c) => ({ value: c.name, label: c.name })),
    [cities]
  );

  const selectedStateName = useMemo(
    () => states.find((s) => s.isoCode === selectedStateCode)?.name ?? "",
    [states, selectedStateCode]
  );

  const handleStateSelect = (nextStateCode: string) => {
    setStateTouched(true);
    setSelectedStateCode(nextStateCode);
    setSelectedCity("");
    setCustomCity("");
    setCityTouched(false);
    onChange("");
  };

  const handleCitySelect = (nextCity: string) => {
    setCityTouched(true);
    setSelectedCity(nextCity);
    if (nextCity === OTHER_CITY_VALUE) {
      onChange(
        customCity.trim() && selectedStateName
          ? `${customCity.trim()}, ${selectedStateName}`
          : ""
      );
      return;
    }
    setCustomCity("");
    onChange(
      nextCity && selectedStateName ? `${nextCity}, ${selectedStateName}` : ""
    );
  };

  const handleCustomCityChange = (nextText: string) => {
    setCityTouched(true);
    setCustomCity(nextText);
    const trimmed = nextText.trim();
    onChange(
      trimmed && selectedStateName ? `${trimmed}, ${selectedStateName}` : ""
    );
  };

  const stateMissing = required && !selectedStateCode;
  const cityMissing =
    required &&
    (!selectedCity ||
      (selectedCity === OTHER_CITY_VALUE && !customCity.trim()));

  const displayStateError = Boolean(
    stateError || ((stateTouched || showError) && stateMissing)
  );
  const displayCityError = Boolean(
    cityError || ((cityTouched || showError) && cityMissing)
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:col-span-2">
      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-state`}>
          {locale === "hi" ? "राज्य / केंद्र शासित प्रदेश" : "State / UT"}
          {required ? " *" : ""}
        </Label>
        <SearchableDropdown
          id={`${idPrefix}-state`}
          options={stateOptions}
          value={selectedStateCode}
          onSelect={handleStateSelect}
          onCloseBlur={() => setStateTouched(true)}
          placeholder={locale === "hi" ? "राज्य चुनें..." : "Select state..."}
          searchPlaceholder={
            locale === "hi" ? "राज्य खोजें..." : "Search state..."
          }
          hasError={displayStateError}
        />
        {displayStateError ? (
          <p className="text-xs font-medium text-red-600">
            {stateError ??
              (locale === "hi"
                ? "कृपया राज्य चुनें।"
                : "Please select your state.")}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-city`}>
          {locale === "hi" ? "शहर / जिला" : "City / Town"}
          {required ? " *" : ""}
        </Label>
        <SearchableDropdown
          id={`${idPrefix}-city`}
          options={cityOptions}
          value={selectedCity}
          onSelect={handleCitySelect}
          onCloseBlur={() => {
            if (selectedStateCode) setCityTouched(true);
          }}
          disabled={!selectedStateCode}
          placeholder={
            !selectedStateCode
              ? locale === "hi"
                ? "पहले राज्य चुनें"
                : "Select state first"
              : locale === "hi"
                ? "शहर चुनें..."
                : "Select city..."
          }
          searchPlaceholder={
            locale === "hi" ? "शहर खोजें..." : "Search city..."
          }
          hasError={displayCityError && selectedCity !== OTHER_CITY_VALUE}
          extraOption={{
            value: OTHER_CITY_VALUE,
            label:
              locale === "hi"
                ? "अन्य शहर (सूची में नहीं है)"
                : "Other city (not listed)",
          }}
        />

        {selectedCity === OTHER_CITY_VALUE ? (
          <Input
            id={`${idPrefix}-custom-city`}
            value={customCity}
            aria-invalid={displayCityError}
            onBlur={() => setCityTouched(true)}
            onChange={(e) => handleCustomCityChange(e.target.value)}
            placeholder={
              locale === "hi"
                ? "अपना शहर / कस्बा लिखें"
                : "Enter your city or town"
            }
            className={cn(
              "mt-2",
              displayCityError &&
                "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
            )}
          />
        ) : null}

        {displayCityError ? (
          <p className="text-xs font-medium text-red-600">
            {cityError ??
              (locale === "hi"
                ? "कृपया अपना शहर चुनें या लिखें।"
                : "Please select or enter your city.")}
          </p>
        ) : null}
      </div>
    </div>
  );
}
