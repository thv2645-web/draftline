# The Draftline Company — Web Development SEO & GEO Practice Lab

**Draftline** (`The Draftline Company`) is a web-development-focused **Broken v1** practice site built from real Draftline website creation offerings, pricing plans, client dossiers, and FAQs—ready for practicing the full workflow of a **Technical AI Search, SEO & Web Implementation Specialist**:

> **Audit -> Implement Fix (HTML/CSS/JS/JSON-LD) -> Desktop & Mobile QA -> Post-Deployment Verification**

- **Live GitHub Pages URL:** https://thv2645-web.github.io/draftline/
- **Repository:** https://github.com/thv2645-web/draftline

## Site Map (v1 Baseline)
- `/` (`index.html`) — Homepage (*From first draft to final launch.*, Capabilities, Selected Web Work, Draftline Method)
- `/services/` — Website Creation, Business Websites, Airbnb Direct-Booking & SEO/GEO Growth
- `/packages/launch-kit/` — Website Pricing (Business Flexi, Airbnb Flexi & Bespoke Website from $1,450 USD)
- `/about/` — Studio Philosophy, Stats & Contact (`hello@draftline.co`)
- `/blog/technical-seo-checklist/` — Technical SEO Launch Checklist
- `/blog/ai-search-geo-guide/` — GEO & AI Search Guide (currently orphaned!)
- `/faq/` — 9 Website Pricing & Flexi Plan FAQs

> **Important:** This v1 baseline intentionally contains technical SEO, Core Web Vitals, mobile layout, GEO/AEO, and JSON-LD bugs. Follow [PRACTICE_GUIDE.md](../portfolio/PRACTICE_GUIDE.md) to audit and fix them one Git branch at a time.

---

## Preview Locally

```powershell
python -m http.server 8000 --directory "C:\Users\villa\Documents\My Projects\draftline"
```
Then open `http://localhost:8000/` in Chrome.

---

## Recommended Practice Workflow

1. **Run your Before Audit** on https://thv2645-web.github.io/draftline/ using Screaming Frog, PageSpeed Insights, Chrome DevTools (desktop + mobile `375px`), and Google Rich Results Test. Save screenshots in `docs/before/`.
2. Work through **Tickets 1–12** in [PRACTICE_GUIDE.md](../portfolio/PRACTICE_GUIDE.md), creating a separate Git branch per ticket (`git checkout -b fix/ticket-name`), reviewing all AI-assisted code diffs carefully before merging.
3. Document your finished work in [CASE_STUDY_TEMPLATE.md](../portfolio/CASE_STUDY_TEMPLATE.md) so you have concrete before/after proof for job applications.
