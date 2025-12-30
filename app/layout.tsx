import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "School Management System",
  description: "Assignment for school data entry and display",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        {/* Navigation Bar */}
        <nav className="bg-white shadow-md p-4 mb-6">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">SchoolPortal</h1>
            <div className="space-x-6">
              <Link 
                href="/addSchool" 
                className="text-gray-600 hover:text-blue-600 font-medium transition"
              >
                Add School
              </Link>
              <Link 
                href="/showSchools" 
                className="text-gray-600 hover:text-blue-600 font-medium transition"
              >
                Show Schools
              </Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="max-w-6xl mx-auto px-4">
          {children}
        </main>
        
        <footer className="mt-12 py-6 text-center text-gray-400 text-sm">
          © 2025 Web Development Assignment
        </footer>
      </body>
    </html>
  );
}