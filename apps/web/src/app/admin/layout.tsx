import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recruitment admin · Focus Group Limited",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
