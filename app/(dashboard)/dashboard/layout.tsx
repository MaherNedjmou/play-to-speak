import "../../globals.css";
import DashboardSidebar from "../../components/DashboardSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <DashboardSidebar />
          {/* Main Content */}
          <main className="flex-1 lg:mr-64 bg-gray-50">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}