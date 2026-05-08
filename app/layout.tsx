import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalaryBench – Benchmark Job Posting Salaries Against Market Rates",
  description: "Analyze job postings, compare salary ranges against real market data, and get competitive salary recommendations. Built for HR managers and recruiters."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d6ac5ee5-066e-4d25-b928-c5a8e72207c9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
