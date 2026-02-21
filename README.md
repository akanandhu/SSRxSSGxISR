# SSR vs SSG vs ISR — What Actually Happens

Practical Next.js demonstration that lets you **observe and measure** the real runtime differences between SSR, SSG, and ISR — no toy examples, no hand-waving.

Companion repository for the blog series:

> **"SSR vs SSG vs ISR — What Actually Happens"**

The purpose is **not** to teach definitions — it is to help you **see, feel and measure** what actually happens on the wire and on the server.

---

This repo focuses on **observability** so you can answer for yourself:

- When is HTML really generated?  
- Where (and how long) is it cached?  
- What actually hits the server on every reload?

---

## 🧪 Pages included (Pages Router)

| Route     | Strategy                        | Fresh on every request? | Timestamp updates?          | Server logs on reload? | TTFB (typical)     |
|-----------|---------------------------------|--------------------------|-----------------------------|------------------------|--------------------|
| `/ssr`    | Server-Side Rendering           | Yes                      | Every single time           | Yes                    | Medium–high        |
| `/ssg`    | Static Site Generation          | No                       | Never (after build)         | No                     | Very low           |
| `/isr`    | Incremental Static Regeneration | After revalidation time  | Only after revalidation     | Only during regen      | Very low → medium  |

---

## 🧪 Pages included (App Router)

| Route        | Strategy                        | Fresh on every request? | Timestamp updates?      | Server logs on reload? | TTFB (typical)    |
|--------------|---------------------------------|--------------------------|-------------------------|------------------------|-------------------|
| `/app-ssr`   | Server-Side Rendering           | Yes                      | Every single time       | Yes                    | Medium–high       |
| `/app-ssg`   | Static Site Generation          | No                       | Never (after build)     | No                     | Very low          |
| `/app-isr`   | Incremental Static Regeneration | After revalidation time  | Only after revalidation | Only during regen      | Very low → medium |

> In the App Router, there are no `getServerSideProps` or `getStaticProps` functions. Instead, rendering strategy is controlled by `fetch()` cache options and the `revalidate` export directly inside Server Components.

---

## 📁 Project Structure

```
├── pages/              # Pages Router
│   ├── api/
│   │   └── product.ts  # Shared API route
│   ├── pages-ssr.tsx   # SSR via getServerSideProps
│   ├── pages-ssg.tsx   # SSG via getStaticProps
│   └── pages-isr.tsx   # ISR via getStaticProps + revalidate
│
├── app/                # App Router
│   ├── app-ssr/
│   │   └── page.tsx    # SSR via no-store fetch
│   ├── app-ssg/
│   │   └── page.tsx    # SSG via default Server Component (static by default)
│   └── app-isr/
│       └── page.tsx    # ISR via revalidate export
```

---

## 🛠 Quick Start

### Development mode (great for seeing SSR live)

```bash
npm install
npm run dev
```

### Production mode (required for SSG and ISR to behave correctly)

```bash
npm run build
npm start
```

> ⚠️ SSG and ISR will not behave as expected in dev mode — Next.js always SSRs pages in development for a faster feedback loop. Always test SSG and ISR with a production build.

---

## 🔍 What to observe

### SSR
- Reload the page repeatedly — the timestamp updates every single time
- Watch your terminal — a server log appears on every request
- TTFB is higher because HTML is generated fresh on each request

### SSG
- Reload the page repeatedly — the timestamp never changes
- No server logs after the initial build
- TTFB is very low because the HTML is pre-built and served as a static file

### ISR
- After the revalidation window (10s by default), the first reload marks the page as stale
- The **next** reload after that gets the freshly regenerated page
- You will briefly see the old page on the triggering request — this is by design (stale-while-revalidate)

---

## 🆚 Pages Router vs App Router — Key Differences

| Feature                  | Pages Router                              | App Router                                      |
|--------------------------|-------------------------------------------|-------------------------------------------------|
| SSR                      | `getServerSideProps`                      | Server Component + `fetch(..., { cache: 'no-store' })` |
| SSG                      | `getStaticProps`                          | Server Component (static by default); use `fetch(..., { cache: 'force-cache' })` explicitly for external APIs |
| ISR                      | `getStaticProps` + `revalidate`           | `export const revalidate = 10` in page file     |
| Data fetching location   | Separate exported functions               | Directly inside the component                   |
| Default behavior         | SSR unless `getStaticProps` is used       | SSG (cached) unless opted out                   |

---

## 📄 License

MIT