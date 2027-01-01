import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Hackathon wins, verified badges and certifications earned by Rohan Gaikwad.",
};

export default function CertificationsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
