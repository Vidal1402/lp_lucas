import { brand, home } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: brand.legalName,
        alternateName: brand.name,
        description: brand.description,
        url: absoluteUrl("/"),
        email: brand.email,
        telephone: brand.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rua Visconde de Pirajá, 550, sala 802",
          addressLocality: "Rio de Janeiro",
          addressRegion: "RJ",
          postalCode: "22410-003",
          addressCountry: "BR",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: brand.email,
          telephone: brand.phone,
          availableLanguage: ["Portuguese"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
        },
      }}
    />
  );
}

export function WebsiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: brand.legalName,
        url: absoluteUrl("/"),
        description: brand.description,
        inLanguage: "pt-BR",
        publisher: { "@type": "Organization", name: brand.legalName },
      }}
    />
  );
}

export function HomeFaqJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: home.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      }}
    />
  );
}
