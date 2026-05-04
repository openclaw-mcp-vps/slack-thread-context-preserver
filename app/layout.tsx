import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThreadVault – Save Slack Thread Context Before It Gets Buried",
  description: "Automatically saves important Slack threads to a searchable knowledge base. Never lose critical decisions, context, or discussions again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d72f7c8d-d7d4-4dc5-a9f5-c585b226fd35"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
