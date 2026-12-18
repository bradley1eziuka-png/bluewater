import { createFileRoute, notFound } from "@tanstack/react-router";

import { CityPage } from "@/components/painting/area-page";
import { SiteLayout } from "@/components/painting/site-layout";
import { getAreaCity } from "@/lib/service-areas-data";
import { areaPageHead } from "@/lib/seo";

const city = getAreaCity("marysville-mi")!;

export const Route = createFileRoute("/service-areas/marysville-mi")({
  head: () => areaPageHead(city),
  component: Page,
});

function Page() {
  if (!city) throw notFound();
  return (
    <SiteLayout>
      <CityPage city={city} />
    </SiteLayout>
  );
}
