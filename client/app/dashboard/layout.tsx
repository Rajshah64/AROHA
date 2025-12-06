import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "अroha Dashboard",
  description: "Smart City Analytics Dashboard",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
