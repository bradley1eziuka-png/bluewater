import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { ServicePage } from "@/components/painting/service-page";
import { isServiceEnabled, SERVICES } from "@/lib/services-data";
import { pageHead } from "@/lib/seo";

const service = SERVICES.kitchen;

export const Route = createFileRoute("/services/kitchen-remodeling")({
  // Services removed from site.config.json → services.enabled return a 404.
  beforeLoad: () => {
    if (!isServiceEnabled("kitchen")) throw notFound();
  },
  head: () =>
    pageHead({
      title: service.seoTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: KitchenRemodelingPage,
});

function KitchenRemodelingPage() {
  return (
    <SiteLayout>
      <ServicePage service={service} />
    </SiteLayout>
  );
}
