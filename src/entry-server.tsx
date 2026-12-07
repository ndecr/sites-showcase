import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { ShowcasePage } from "./views/layouts";
import { site, templates } from "./content";

export function render() {
  return renderToString(<StrictMode><ShowcasePage /></StrictMode>);
}

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": "https://ndecressac.fr/#organization",
      name: site.brand, url: `${site.companyUrl}/`, logo: "https://ndecr.github.io/sites-showcase/brand/nd.svg",
    },
    {
      "@type": "WebSite", "@id": "https://ndecr.github.io/sites-showcase/#website",
      url: "https://ndecr.github.io/sites-showcase/", name: "Nicolas Decressac · Création de sites web",
      inLanguage: "fr-FR", publisher: { "@id": "https://ndecressac.fr/#organization" },
    },
    {
      "@type": "CollectionPage", "@id": "https://ndecr.github.io/sites-showcase/#webpage",
      url: "https://ndecr.github.io/sites-showcase/", name: "Création de sites web à La Rochelle : nos démos | Nicolas Decressac",
      description: "Sites vitrines, boutiques en ligne et réservation pour les commerçants, artisans et PME de La Rochelle et Charente-Maritime. Découvrez les démos Nicolas Decressac.",
      inLanguage: "fr-FR", isPartOf: { "@id": "https://ndecr.github.io/sites-showcase/#website" },
      about: { "@id": "https://ndecr.github.io/sites-showcase/#service" }, mainEntity: { "@id": "https://ndecr.github.io/sites-showcase/#catalogue" },
    },
    {
      "@type": "Service", "@id": "https://ndecr.github.io/sites-showcase/#service",
      name: "Création de sites web personnalisés", serviceType: "Sites vitrines, e-commerce et réservation",
      provider: { "@id": "https://ndecressac.fr/#organization" },
      areaServed: ["La Rochelle", "Charente-Maritime"], url: site.contactUrl,
    },
    {
      "@type": "ItemList", "@id": "https://ndecr.github.io/sites-showcase/#catalogue",
      name: "Démonstrations de sites personnalisables Nicolas Decressac", numberOfItems: templates.length,
      itemListElement: templates.map((template, index) => ({
        "@type": "ListItem", position: index + 1,
        item: { "@type": "WebPage", name: `${template.name} — démo ${template.business}`,
          url: template.demoUrl, description: template.description },
      })),
    },
  ],
};
