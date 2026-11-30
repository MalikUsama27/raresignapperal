# Product schema warning ka hal (bina jhooti qeemat ya rating ke)

## Masla
Search Console 2 product pages (Prime Baseball/Softball Uniforms, Elite Pullover Hoodies) par keh raha hai ke Product schema mein "offers", "review" ya "aggregateRating" nahi. Hamari site B2B quotation par chalti hai, is liye asal fixed price ya customer rating mojood nahi. Google bina price ke "offers" qubool nahi karta, aur jhooti price/rating lagana Google policy ke khilaf hai.

## Hal (Option 1 — B2B factory schema)
- Product pages ka structured data "Product" se badal kar B2B manufacturing format mein: page ko "ItemPage" ke taur par, jis ka main item custom manufacturing service ho (provider: Rare Signs Apparel, areaServed: USA/UK/Europe/Australia, countryOfOrigin: Pakistan).
- Product ka naam, tasveer, category, material/GSM, brand aur manufacturer sab machine-readable rahenge.
- Is se "Product snippets" report mein ye warning aage nahi aayegi kyunki page ab retail product snippet ke liye claim nahi karega. Ranking par koi nuqsan nahi; ye warning pehle bhi ranking penalty nahi thi.
- Breadcrumb schema waisa hi rahega.

## Aap ke karne ka kaam (baad mein)
- Publish karein, phir Search Console mein is report par "Validate Fix" dabayein.
- Agar kabhi asal starting wholesale prices hon, to "offers" ke sath wapas Product schema lagaya ja sakta hai.

## Technical details
- `src/routes/products/$slug.tsx` head() JSON-LD: `@type: Product` hata kar `ItemPage` with `mainEntity: { @type: Service, serviceType: "Custom sportswear manufacturing", name, image, category, provider: Organization, areaServed, brand }` + `countryOfOrigin` via additionalProperty.
- Koi fake price, rating, review nahi.
- Typecheck + SSR se JSON-LD check.
