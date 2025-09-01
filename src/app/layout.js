
// app/layout.js
import "./globals.css";

export const metadata = {
  title: "School App",
  description: "Mini project with Next.js + MySQL",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
