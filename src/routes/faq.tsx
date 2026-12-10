import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { faqsQuery } from "@/lib/queries";
import { CtaSection, PageHero } from "@/components/site/PageShell";
import { canonical } from "@/lib/site";
import { buyerFaqSchema, mergeBuyerFaqs } from "@/lib/buyer-faqs";

export const Route = createFileRoute("/faq")({
  loader: async ({ context }) => {
    const faqs = await context.queryClient.ensureQueryData(faqsQuery());
    return { faqs: mergeBuyerFaqs(faqs) };
  },
  head: ({ loaderData }) => ({
    links: [{ rel: "canonical", href: canonical("/faq") }],
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: canonical("/faq") },
      { title: "Sportswear Sourcing FAQ | Rare Signs Apparel" },
      {
        name: "description",
        content:
          "Buyer answers on custom sportswear sourcing: quotation requirements, fabrics, sizing, samples, production planning and international shipping.",
      },
      { property: "og:title", content: "Sportswear Sourcing FAQ | Rare Signs Apparel" },
      { property: "og:description", content: "Practical answers for teams, brands and wholesalers sourcing custom sportswear from Sialkot, Pakistan." },
    ],
    scripts: loaderData?.faqs.length
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify(buyerFaqSchema(loaderData.faqs, canonical("/faq"))),
          },
        ]
      : [],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { faqs } = Route.useLoaderData();

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Everything buyers ask before the first order"
        description="Custom sportswear sourcing, from your first specification to international delivery. For order-specific requirements, contact the export team on WhatsApp or email."
      />

      <section className="border-t border-border py-20 md:py-28">
        <div className="container-page max-w-3xl">
          <div className="w-full border-t border-border">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-left font-display text-base focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="pb-6 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
