# AI assistants (ChatGPT, Perplexity, Claude) mein website ki visibility

## Maqsad
Jab koi buyer ChatGPT jaise AI assistant se sportswear manufacturer ke bare mein pooche, to AI ko Rare Signs Apparel ke bare mein saaf, sahi aur asaani se parhne wali maloomat mile. Is se recommendation ki guarantee nahi milti, lekin AI ke liye company ko samajhna aur quote karna asaan ho jata hai.

## Abhi ki haalat (check ki hui)
- AI bots ko site parhne se roka nahi gaya; sirf admin panel band hai.
- AI assistants ke liye alag company summary file mojood nahi.
- AI bots ka naam le kar ijazat nahi likhi (sirf aam ijazat hai).

## Kya banega

### 1. AI ke liye company summary file
Website par aik chhoti file jo AI assistants seedha parhte hain. Is mein hoga:
- Company kaun hai: custom sportswear manufacturer aur exporter, 2017 se qaim.
- Confirmed facts: 20,000 units mahana, 50+ in-house team, 40+ export markets.
- Kya banate hain: basketball uniforms, hoodies, tracksuits, soccer, American football, ice hockey waghaira.
- Ahem pages ke links: Products, Manufacturing, Customization, Export Markets, USA/UK/Europe/Australia pages, FAQ, Blog, Contact.
- Inquiry ka tareeqa: WhatsApp aur email (koi online checkout nahi).
- Koi price nahi likhi jayegi.

### 2. AI bots ko naam le kar ijazat
ChatGPT, Perplexity, Claude aur Google ke AI bots ke liye saaf ijazat, taake woh public pages parh saken. Admin panel sab ke liye band rahega.

### 3. About page par seedhe jawab wale facts
About page par aik chhota "Company at a glance" hissa, jis mein mukhtasar sawal-jawab hon, maslan:
- Rare Signs Apparel kya karti hai?
- Kab qaim hui?
- Mahana production kitni hai?
- Kin mulkon ko export karti hai?
- Quotation kaise li jaye?

Yeh jumle wohi confirmed facts use karenge jo site par pehle se hain; koi naya dawa nahi banega.

### 4. Jaanch
- Summary file aur bots wali file browser mein khol kar dekhna.
- About page par naya hissa dikhna, aur baqi page pehle jaisa rehna.

## Aap ke karne ke kaam (website se bahar)
- App publish karna.
- Bing Webmaster Tools par site add kar ke sitemap submit karna (ChatGPT zyada tar Bing use karta hai).
- Directories (Europages, Kompass, TradeKey, Sialkot Chamber), LinkedIn page aur Google Business Profile.

## Technical details
- `public/llms.txt`: llmstxt.org format (H1, blockquote summary, H2 link sections `Pages`, `Products`, `Export markets`, `Guides`, `Optional`). Absolute URLs on https://raresignsapparel.com. Only public routes; one or two representative product/blog entries, no `/admin`.
- `public/robots.txt`: add explicit `Allow: /` groups for `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, each with `Disallow: /admin`; keep existing groups and Sitemap line.
- `src/routes/about.tsx`: new "Company at a glance" Q&A section fed from the shared facts in `src/lib/company.ts` so numbers stay in one place and render during SSR. No FAQPage JSON-LD, no prices or offers.
- No database or admin changes.

## Optional ideas
- Bing Webmaster Tools ko Lovable se connect karna, taake sitemap yahin se submit ho aur Bing ki searches dekhi ja saken.
- Canada, Germany, UAE jaise naye country pages.
