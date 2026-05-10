import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Agent Studio Playground",
  description: "Throwaway repo that Agent Studio runs spin up for live preview.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          background: "#fafafa",
          color: "#171717",
        }}
      >
        {children}
      </body>
    </html>
  );
}
