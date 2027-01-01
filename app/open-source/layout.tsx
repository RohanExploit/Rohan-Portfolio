import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Open-source projects and contributions by Rohan Gaikwad.",
};

export default function OpenSourceLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
