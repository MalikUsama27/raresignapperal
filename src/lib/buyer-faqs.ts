import { COMPANY_FACTS } from "./company";

export type BuyerFaq = { question: string; answer: string };

/** Practical sourcing answers, without unconfirmed order-specific promises. */
export const BUYER_SOURCING_FAQS: BuyerFaq[] = [
  {
    question: "Where is Rare Signs Apparel based, and when was it established?",
    answer: `Rare Signs Apparel is a custom sportswear manufacturer and exporter based in Sialkot, Pakistan, established in ${COMPANY_FACTS.establishedYear}. We work with sports teams, brands and wholesalers on custom apparel inquiries.`,
  },
  {
    question: "What is your monthly production capacity?",
    answer: `Our monthly production capacity is ${COMPANY_FACTS.unitsPerMonth.toLocaleString("en-US")} units, supported by a ${COMPANY_FACTS.team}+ in-house team. Availability for a particular order depends on its specifications and the current production schedule; confirm your required shipment date with the export team.`,
  },
  {
    question: "What information should I send for a custom sportswear quotation?",
    answer: "Send the product type or reference link, design or tech pack, required quantity, size breakdown, fabric preferences, logo artwork, delivery country and required delivery date. Include any label or packaging requirements. If a specification is not decided, tell the export team so it can be discussed before the order is confirmed.",
  },
  {
    question: "How do I choose the right fabric and GSM for my order?",
    answer: "Describe the sport, climate, intended use and preferred fit. Share your target fabric composition, fabric weight (GSM) and any stretch, breathability or durability requirements. Ask the team to confirm the proposed fabric and available sample options before approving bulk production; one fabric specification does not suit every product.",
  },
  {
    question: "What size chart should I use for an international teamwear order?",
    answer: "Share your own size chart or ask the team to confirm the proposed garment measurements for your market. Specify adult or youth sizing, fit preferences and quantities by size. Review measurement points and tolerances with the team instead of relying only on labels such as S, M or L.",
  },
  {
    question: "What should I check before approving a sample or bulk order?",
    answer: "Review the agreed fabric, measurements, fit, colours, logo placement, decoration, stitching, labels and packaging. Record any changes in writing and confirm the final specification with the export team. Ask which sample and approval arrangements are available for your particular order.",
  },
  {
    question: "How should I plan a delivery deadline for a tournament or launch?",
    answer: "Share the date the garments must arrive, not only the event date, along with your delivery destination. Ask the export team to confirm the schedule for specification approval, sampling if required, production and freight. Allow for customs clearance and local delivery; the final timeline must be agreed for your order.",
  },
  {
    question: "Who should confirm shipping documents, customs duties and import requirements?",
    answer: "Before confirming an order, ask the export team which shipping documents and delivery terms are included. Check destination-specific import requirements, duties and taxes with your customs broker or local authority. Agree who is responsible for freight, clearance and local delivery in writing; requirements vary by country and shipment.",
  },
];

export function mergeBuyerFaqs(existing: readonly BuyerFaq[]): BuyerFaq[] {
  const seen = new Set<string>();
  return [...existing, ...BUYER_SOURCING_FAQS].filter((faq) => {
    const key = faq.question.trim().toLowerCase().replace(/[?\s]+$/g, "");
    if (!key || !faq.answer.trim() || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Both the rendered answers and JSON-LD consume the same merged list. */
export function buyerFaqSchema(faqs: readonly BuyerFaq[], url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#buyer-faq`,
    url,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}