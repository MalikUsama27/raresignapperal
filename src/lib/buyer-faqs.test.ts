import { test } from "node:test";
import assert from "node:assert/strict";
import { BUYER_SOURCING_FAQS, buyerFaqSchema, mergeBuyerFaqs } from "./buyer-faqs";

test("FAQ schema includes exactly the sourcing questions and answers supplied to the page", () => {
  const faqs = mergeBuyerFaqs([{ question: "Can I send a tech pack?", answer: "Send it to the export team." }]);
  const schema = buyerFaqSchema(faqs, "https://raresignapperal.lovable.app/faq");
  assert.equal(schema["@type"], "FAQPage");
  assert.equal(schema.mainEntity.length, 9);
  assert.deepEqual(schema.mainEntity.map((item) => ({ question: item.name, answer: item.acceptedAnswer.text })), faqs);
  for (const item of schema.mainEntity) {
    assert.equal(item["@type"], "Question");
    assert.equal(item.acceptedAnswer["@type"], "Answer");
  }
});

test("merging preserves admin answers and removes duplicate or empty questions", () => {
  const first = BUYER_SOURCING_FAQS[0];
  assert.ok(first);
  const faqs = mergeBuyerFaqs([
    { question: first.question.toUpperCase(), answer: "Existing approved answer." },
    { question: first.question, answer: "Duplicate answer." },
    { question: "", answer: "No question." },
    { question: "Empty answer?", answer: " " },
  ]);
  assert.equal(faqs.length, 8);
  assert.equal(faqs[0]?.answer, "Existing approved answer.");
});

test("buyer FAQ structured data never adds prices, offers, reviews or ratings", () => {
  const schema = buyerFaqSchema(BUYER_SOURCING_FAQS, "https://raresignapperal.lovable.app/faq");
  const keys: string[] = [];
  JSON.stringify(schema, (key, value: unknown) => { keys.push(key); return value; });
  for (const forbidden of ["price", "priceCurrency", "offers", "review", "aggregateRating"]) {
    assert.equal(keys.includes(forbidden), false);
  }
});