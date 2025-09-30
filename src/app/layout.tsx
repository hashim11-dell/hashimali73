import Link from "next/link";

export const metadata = {
  title: "Professional Business Company",
  description: "We provide top-notch business solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-800">
        <header className="bg-white shadow-md">
          <div className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-xl font-bold">
              <Link href="/">BusinessCo</Link>
            </h1>
            <nav className="space-x-4">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <Link href="/about" className="hover:text-blue-600">About</Link>
              <Link href="/services" className="hover:text-blue-600">Services</Link>
              <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center p-4 mt-10">
          &copy; {new Date().getFullYear()} BusinessCo. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
