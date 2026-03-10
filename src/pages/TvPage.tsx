
import { TvProvider } from "../contexts/TvContext";

import TvPageContent from "../components/TvPageContent";


// keep TvProvider at the top level so that any hook usage occurs inside it
export default function TvPage() {
  return (
    <TvProvider>
      <TvPageContent />
    </TvProvider>
  )
}
