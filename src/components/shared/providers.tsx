"use client";

import { Toaster } from "sonner";
import { LocaleProvider } from "@/hooks/use-locale";
import { MockStoreProvider } from "@/hooks/use-mock-store";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <MockStoreProvider>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: "12px",
              border: "1px solid #d4ece1",
              color: "#11392F",
            },
          }}
        />
      </MockStoreProvider>
    </LocaleProvider>
  );
}
