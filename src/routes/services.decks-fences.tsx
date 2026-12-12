import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { ServicePage } from "@/components/painting/service-page";
import { isServiceEnabled, SERVICES } from "@/lib/services-data";
import { pageHead } from "@/lib/seo";

const service = SERVICES.decksFences;

export const Route = createFileRoute("/services/decks-fences")({
  // Services removed from site.config.json → services.enabled return a 404.
  beforeLoad: () => {
    if (!isServiceEnabled("decksFences")) throw notFound();
  },
  head: () =>
    pageHead({
      title: service.seoTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: DecksFencesPage,
});

function DecksFencesPage() {
  return (
    <SiteLayout>
      <ServicePage service={service} />
    </SiteLayout>
  );
}
