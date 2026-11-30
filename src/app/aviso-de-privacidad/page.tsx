import { LegalPage } from "@/components/LegalPage";
import { legalDocs } from "@/lib/legal";

export default function Page() {
  return <LegalPage doc={legalDocs[0]} />;
}
