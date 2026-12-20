import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact SahiDaam",
  description: "Contact SahiDaam with questions, feedback or suggestions about independent consumer buying and repair guidance.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
