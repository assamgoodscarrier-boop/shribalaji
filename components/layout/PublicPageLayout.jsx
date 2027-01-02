import PublicFooter from "@/components/layout/PublicFooter";
import PublicNavbar from "@/components/layout/PublicNavbar";
import WhatsAppFloatButton from "@/components/public/WhatsAppFloatButton";

export default function PublicPageLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter />
      <WhatsAppFloatButton />
    </div>
  );
}
