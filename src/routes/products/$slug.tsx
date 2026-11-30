import { imageAlt } from "@/lib/seo";
import { countryMarket } from "@/lib/country-markets";
import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Check, MessageCircle, Package, Palette, Truck } from "lucide-react";
import { productQuery } from "@/lib/queries";
import { canonical, COMPANY_NAME } from "@/lib/site";
import { absoluteImageUrl, seoDescription, breadcrumbSchema, productTitle, b2bDescription } from "@/lib/seo";
import { productWhatsappMessage, whatsappLink } from "@/lib/whatsapp";
import { InquiryDialog } from "@/components/site/InquiryDialog";
import { ProductCard } from "@/components/site/ProductCard";
import { Breadcrumbs } from "@/components/site/PageShell";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { b2bContentFor } from "@/lib/b2b-content";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!data) throw notFound();
    const p = data.product;
    return {
      slug: p.slug,
      name: p.name,
      sku: p.sku,
      material: p.material,
      category: p.categories?.name ?? null,
      image: p.image_url,
      seo: p.seo_description ?? b2bDescription(p.name),
      seoTitle: p.seo_title,
      keywords: p.keywords || [p.name, `custom ${p.name}`, `${p.name} manufacturer`, `wholesale ${p.name}`, `${p.categories?.name ?? "sportswear"} exporter`, "Sialkot sportswear manufacturer"].map((k) => k.toLowerCase()).join(", "),
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = canonical(`/products/${loaderData.slug}`);
    const image = loaderData.image ? absoluteImageUrl(loaderData.image) : null;
    const description = seoDescription(loaderData.name, loaderData.seo);
    const title = productTitle(loaderData.name, loaderData.seoTitle);

    return {
      meta: [
        { title },
        { name: "description", content: description },
        ...(loaderData.keywords ? [{ name: "keywords", content: loaderData.keywords }] : []),
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: loaderData.name, path: `/products/${loaderData.slug}` }])) },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemPage",
            url,
            name: loaderData.name,
            description,
            mainEntity: {
              "@type": "Service",
              serviceType: "Custom sportswear manufacturing",
              name: `Custom ${loaderData.name} Manufacturing`,
              description,
              ...(image ? { image: [image] } : {}),
              ...(loaderData.category ? { category: loaderData.category } : {}),
              brand: { "@type": "Brand", name: COMPANY_NAME },
              provider: { "@type": "Organization", name: COMPANY_NAME },
              areaServed: ["US", "GB", "EU", "AU"].map((name) => ({ "@type": "Place", name })),
              additionalProperty: [
                { "@type": "PropertyValue", name: "Country of origin", value: "Pakistan" },
                ...(loaderData.material ? [{ "@type": "PropertyValue", name: "Material", value: loaderData.material }] : []),
                ...(loaderData.sku ? [{ "@type": "PropertyValue", name: "Style code", value: loaderData.sku }] : []),
              ],
            },

          }),
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(productQuery(slug));
  if (!data) return null;
  const { product, related } = data;
  const specs = (product.specifications ?? {}) as Record<string, string>;
  const b2b = b2bContentFor(product.name, product.categories?.name);
  const images = [product.image_url, ...((product.gallery ?? []) as string[])].filter(
    (src, index, all): src is string => Boolean(src) && all.indexOf(src) === index,
  );

  return (
    <>
      <section className="bg-hero pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: "Products", to: "/products" },
              ...(product.categories
                ? [
                    {
                      label: product.categories.name,
                      to: "/category/$slug",
                      params: { slug: product.categories.slug },
                    },
                  ]
                : []),
              { label: product.name },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <ProductGallery name={product.name} category={product.categories?.name} images={images} />
            </Reveal>

            <div>
              {product.subcategories ? (
                <p className="eyebrow">{product.subcategories.name}</p>
              ) : null}
              <h1 className="display-lg mt-3 text-balance">{product.name}</h1>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{product.short_description}</p>

              <dl className="mt-7 grid gap-4 sm:grid-cols-2">
                <Detail icon={Package} label="Product code" value={product.sku ?? "—"} />
                <Detail icon={Truck} label="Fast shipping" value="Worldwide air & sea freight" />
                <Detail icon={Palette} label="Material" value={product.material ?? "—"} />
                <Detail
                  icon={Check}
                  label="Category"
                  value={`${product.categories?.name ?? ""}${product.subcategories ? ` · ${product.subcategories.name}` : ""}`}
                />
              </dl>

              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Available sizes
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <span key={size} className="rounded-md border border-border px-3 py-1.5 text-xs font-medium">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Stock colourways
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <span
                        key={color}
                        className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-8 rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Pricing:</span> quoted per order based on quantity,
                fabric and decoration. Send an inquiry for a costed spec sheet.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <InquiryDialog
                  productName={product.name}
                  productId={product.id}
                  trigger={
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.02]"
                    >
                      Request a quote <ArrowRight className="size-4" />
                    </button>
                  }
                />
                <a
                  href={whatsappLink(productWhatsappMessage(product.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-primary/40 px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
                >
                  <MessageCircle className="size-4" /> WhatsApp inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-xl font-semibold">Product description</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

            <h2 className="mt-10 font-display text-xl font-semibold">Customisation options</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.customization}</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-display text-lg font-semibold">Specifications</h2>
            <dl className="mt-5 divide-y divide-border">
              {Object.entries(specs).map(([key, value]) => (
                <div key={key} className="grid grid-cols-[8rem_1fr] gap-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{key}</dt>
                  <dd>{String(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {b2b ? (
        <section className="border-t border-border py-16 md:py-20">
          <div className="container-page grid gap-12 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-semibold">Factory spec sheet</h2>
              <dl className="mt-5 divide-y divide-border">
                {b2b.specs.map(([key, value]) => (
                  <div key={key} className="grid grid-cols-[8rem_1fr] gap-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Buyer questions</h2>
              <div className="mt-5 space-y-3">
                {b2b.faqs.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-border p-4">
                    <summary className="cursor-pointer text-sm font-semibold">{f.q}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
              {b2b.markets?.length ? (
                <p className="mt-5 text-sm text-muted-foreground">
                  Exporting to:{" "}
                  {b2b.markets.map((slug, i) => {
                    const market = countryMarket(slug);
                    return market ? (
                      <span key={slug}>
                        {i ? " · " : ""}
                        <Link to="/export-markets/$country" params={{ country: slug }} className="text-primary hover:underline">
                          {market.name}
                        </Link>
                      </span>
                    ) : null;
                  })}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section className="border-t border-border bg-surface py-16 md:py-24">
          <div className="container-page">
            <SectionHeading eyebrow="Related styles" title="Others in this category">
              <Link
                to="/products"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                View catalogue <ArrowRight className="size-4" />
              </Link>
            </SectionHeading>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Package;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        <Icon className="size-3.5 text-primary" /> {label}
      </dt>
      <dd className="mt-1.5 text-sm">{value}</dd>
    </div>
  );
}

function ProductGallery({ name, category, images }: { name: string; category?: string | null; images: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [images.join("|")]);

  if (!images.length) return null;

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <img
          key={images[active]}
          src={images[active]}
          alt={imageAlt("product", name, { category, index: active })}
          width={1200}
          height={900}
          className="aspect-4/3 w-full animate-in fade-in object-cover duration-500"
        />
      </div>
      {images.length > 1 ? (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${name} view ${index + 1}`}
              aria-current={index === active}
              className={`overflow-hidden rounded-lg border bg-surface transition-colors ${
                index === active ? "border-primary" : "border-border hover:border-primary/50"
              }`}
            >
              <img
                src={src}
                alt={imageAlt("product", name, { category, index: index + 1 })}
                loading="lazy"
                className={`aspect-square w-full object-cover transition-opacity duration-300 ${
                  index === active ? "opacity-100" : "opacity-70 hover:opacity-100"
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
