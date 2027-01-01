import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";

export default function Chrome({ children }: { children: React.ReactNode }) {
  return <div className="theme-clothing"><Header /><main id="main">{children}</main><SiteFooter /></div>;
}
