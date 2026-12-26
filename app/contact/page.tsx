import ContactPageContent from "@/components/pages/ContactPageContent";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/contact");

export default function Page() {
  return <ContactPageContent />;
}
