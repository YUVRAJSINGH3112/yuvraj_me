import CertificatesPageContent from "@/components/pages/CertificatesPageContent";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/certificates");

export default function Page() {
  return <CertificatesPageContent />;
}
