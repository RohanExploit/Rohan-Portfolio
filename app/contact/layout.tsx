import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, phone and social links for Rohan Gaikwad.",
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
