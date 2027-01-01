import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Claude for Startups",
  description: "Rohan Gaikwad's Claude for Startups selection letter.",
};

export default function ClaudeForStartupsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
