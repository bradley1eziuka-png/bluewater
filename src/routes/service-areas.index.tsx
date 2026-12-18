import { createFileRoute } from "@tanstack/react-router";

import { ServiceAreasHub } from "@/components/painting/area-page";
import { SiteLayout } from "@/components/painting/site-layout";
import { areaHubHead } from "@/lib/seo";

export const Route = createFileRoute("/service-areas/")({
  head: () => areaHubHead(),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <ServiceAreasHub />
    </SiteLayout>
  );
}
