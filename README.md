# Draftline — Technical SEO, GEO & Web Implementation Practice Lab

**Draftline** is a realistic mock website-services studio built specifically as a **Broken v1** baseline for practicing the full workflow of a **Technical AI Search, SEO & Web Implementation Specialist**:

> **Audit -> Implement Fix (HTML/CSS/JS/JSON-LD) -> Desktop & Mobile QA -> Post-Deployment Verification**

## Site Map (v1 Baseline)
- `/` (`index.html`) — Homepage
- `/services/` — Website Services overview
- `/packages/launch-kit/` — Website Launch Starter Kit (₱25,000 PHP)
- `/about/` — Company & Founder Bio (Marco Reyes)
- `/blog/technical-seo-checklist/` — Article 1
- `/blog/ai-search-geo-guide/` — Article 2 (currently orphaned!)
- `/faq/` — Service FAQs

> **Important:** This v1 baseline intentionally contains technical SEO, Core Web Vitals, mobile layout, GEO/AEO, and JSON-LD bugs. Follow [PRACTICE_GUIDE.md](../portfolio/PRACTICE_GUIDE.md) to audit and fix them one Git branch at a time.

---

## 1. Preview Locally on Your Computer

Run a local static server from inside this folder so relative links and paths behave like a real web server:

**Option A — Python (pre-installed on many machines):**
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000/` in Chrome.

**Option B — Node.js (`npx serve`):**
```powershell
npx serve .
```

*(Avoid double-clicking `index.html` via `file://` when testing Lighthouse or DevTools, because `file://` handles paths and network waterfalls differently than HTTPS.)*

---

## 2. Publish Live on GitHub Pages (Free)

To practice real `robots.txt`, **Google Search Console**, **Bing Webmaster Tools**, **Screaming Frog**, **PageSpeed Insights**, and **Rich Results Test**, publish this repository live:

1. Create a **public** repository on GitHub named **`<your-github-username>.github.io`**
   *(Using `<username>.github.io` puts your site at the root domain so `/robots.txt` and `/sitemap.xml` work properly for Googlebot and AI crawlers.)*
2. Connect this local folder to GitHub and push `main`:
   ```powershell
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
3. In GitHub, open **Settings -> Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Click **Save**
4. Wait 1–2 minutes and visit `https://<your-github-username>.github.io/`.

---

## 3. Recommended Practice Workflow

1. **Deploy v1 first** and run your **Before Audit** using Screaming Frog, PageSpeed Insights, Chrome DevTools (desktop + mobile `375px`), and Google Rich Results Test. Save screenshots in `docs/before/`.
2. Work through **Tickets 1–12** in [PRACTICE_GUIDE.md](../portfolio/PRACTICE_GUIDE.md), creating a separate Git branch per ticket (`git checkout -b fix/ticket-name`), reviewing all AI-assisted code diffs carefully before merging.
3. Document your finished work in [CASE_STUDY_TEMPLATE.md](../portfolio/CASE_STUDY_TEMPLATE.md) so you have concrete before/after proof for job applications.
