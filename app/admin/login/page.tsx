import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata = { title: "Admin sign in | Ferguson Roofing", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin");
  return (
    <div className="admin-page">
      <div className="admin-card">
        <a href="/" className="brand" style={{ color: "#182722" }}>
          <span className="brand-mark"><svg viewBox="0 0 52 42"><path d="M3 22 26 4l23 18M10 20v18h32V20M20 38V25h12v13" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg></span>
          <span className="brand-copy"><strong>FERGUSON</strong><small>ROOFING · PRIVATE ADMIN</small></span>
        </a>
        <h1>Welcome back.</h1>
        <p>Sign in to manage website pages, services, materials, testimonials, FAQs, enquiries, and business details.</p>
        <AdminLoginForm />
      </div>
    </div>
  );
}
