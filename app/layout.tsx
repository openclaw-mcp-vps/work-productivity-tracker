import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevClock – Anonymous Developer Productivity Benchmarking",
  description: "Track actual coding time vs reported hours. Compare your productivity against anonymous industry benchmarks."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="416e0cef-b447-4e12-af1b-698ccc4f8727"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
