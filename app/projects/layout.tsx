import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Rohan Gaikwad, including KHOJ, AdaptiveMarket, Q-DARPAN, ComplianceMind and VishwaGuru, with screenshots and source code.",
};

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
