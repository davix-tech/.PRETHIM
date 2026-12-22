import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "REDEN — Ecommerce Intelligence & Automation",
  description:
    "REDEN by PRETHIM helps online stores turn storefront signals into adaptive commerce actions, including abandoned-cart recovery and revenue intelligence.",
  alternates: {
    canonical: "https://prethim.site/reden",
  },
  openGraph: {
    title: "REDEN — Ecommerce Intelligence & Automation",
    description:
      "Turn storefront signals into adaptive commerce actions with REDEN by PRETHIM.",
    url: "https://prethim.site/reden",
    siteName: "PRETHIM",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RedenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "REDEN",
    alternateName: "REDEN by PRETHIM",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://prethim.site/reden",
    description:
      "Ecommerce intelligence and automation that turns storefront signals into adaptive commerce actions, including abandoned-cart recovery and revenue intelligence.",
    publisher: {
      "@type": "Organization",
      name: "PRETHIM",
      url: "https://prethim.site",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
