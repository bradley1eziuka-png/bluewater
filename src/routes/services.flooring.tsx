import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { ServicePage } from "@/components/painting/service-page";
import { isServiceEnabled, SERVICES } from "@/lib/services-data";
import { pageHead } from "@/lib/seo";

const service = SERVICES.flooring;

export const Route = createFileRoute("/services/flooring")({
  // Services removed from site.config.json → services.enabled return a 404.
  beforeLoad: () => {
    if (!isServiceEnabled("flooring")) throw notFound();
  },
  head: () =>
    pageHead({
      title: service.seoTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: FlooringPage,
});

function FlooringPage() {
  return (
    <SiteLayout>
      <ServicePage service={service} />
    </SiteLayout>
  );
}
