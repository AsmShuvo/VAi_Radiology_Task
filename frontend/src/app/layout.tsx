import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VAi Radiology — Workspace",
  description:
    "A unified workspace: date-specific Kanban task management and polygon image annotation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-screen flex flex-col text-foreground antialiased">
        {/* Top navigation bar — glassmorphic, sticky. */}
        <header className="glass sticky top-0 z-20 mx-4 mt-4 flex items-center justify-between rounded-2xl px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
              {/* Raw inline SVG logo — no icon library. */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="12" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="19" width="7" height="2" rx="1" />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-tight">
              VAi Radiology
            </span>
          </div>
          <nav className="flex items-center gap-1 text-sm text-muted">
            <a
              href="/board"
              className="rounded-lg px-3 py-1.5 hover:bg-white/5 hover:text-foreground"
            >
              Board
            </a>
            <a
              href="/annotate"
              className="rounded-lg px-3 py-1.5 hover:bg-white/5 hover:text-foreground"
            >
              Annotate
            </a>
          </nav>
        </header>

        {/* Page content */}
        <div className="flex flex-1 flex-col p-4">{children}</div>
      </body>
    </html>
  );
}
