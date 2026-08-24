import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { TransferRequestPage } from "@/components/TransferRequestPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { getDictionary } from "@/i18n";
import {
  breadcrumbJsonLd,
  jsonLdGraph,
  organizationJsonLd,
  pageMetadata,
  webPageJsonLd,
} from "@/lib/seo";

const transferRequestPath = "/transfer-talebi";
const tr = getDictionary("tr");

export const metadata: Metadata = pageMetadata({
  title: tr.transferRequest.metaTitle,
  description: tr.transferRequest.metaDescription,
  path: transferRequestPath,
  keywords: [
    "Beşinci Mevsim transfer talebi",
    "Ankara VIP transfer talep formu",
    "Esenboğa havaalanı transfer talebi",
    "TURSAB 18563",
  ],
});

export default function TransferRequestRoute() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          organizationJsonLd(),
          {
            ...webPageJsonLd({
              path: transferRequestPath,
              title: tr.transferRequest.metaTitle,
              description: tr.transferRequest.metaDescription,
            }),
            "@type": "ContactPage",
          },
          breadcrumbJsonLd([
            { name: tr.servicePage.back, path: "/" },
            { name: tr.nav.transferRequest, path: transferRequestPath },
          ]),
        ])}
      />
      <Navbar />
      <TransferRequestPage />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
