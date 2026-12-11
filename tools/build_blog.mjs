// Build the blog: blog/index.html plus one page per post in tools/blog_posts.mjs.
//
// Header styles, menu and footer are copied from faq.html so blog pages match the
// rest of the site. Run from anywhere:  node tools/build_blog.mjs
// After adding a post: re-run, then add its URL to sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { POSTS } from "./blog_posts.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://westtnlawnandpest.com";
const BUSINESS_ID = SITE + "/#business";
const AUTHOR_ID = SITE + "/about#walter-via";

const faq = fs.readFileSync(path.join(ROOT, "faq.html"), "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n");

function between(text, start, end, includeEnd = true) {
  const i = text.indexOf(start);
  if (i < 0) throw new Error("faq.html template marker not found: " + start);
  const j = text.indexOf(end, i);
  if (j < 0) throw new Error("faq.html template marker not found: " + end);
  return text.slice(i, j + (includeEnd ? end.length : 0));
}

// Make relative links work from inside /blog/.
function upOne(fragment) {
  return fragment
    .replace(/(href|src)="([^"]*)"/g, (m, attr, url) => {
      if (/^(https?:|tel:|mailto:|#|\/|data:)/.test(url)) return m;
      if (url.startsWith("./")) url = url.slice(2);
      return `${attr}="../${url}"`;
    })
    .replaceAll("url('fonts/", "url('../fonts/");
}

const fontsCss = upOne(between(faq, "  <style>\n    @font-face", "  </style>"));
const mainCss = upOne(between(faq, "  <style>\n    *, *::before", "</head>", false));
const promoNav = upOne(between(faq, '  <div class="promo">', "  </nav>")
  .replace('<a href="faq" class="active">FAQ</a>', '<a href="faq">FAQ</a>'));
const footer = upOne(between(faq, '  <footer class="footer">', "  </footer>"));
const scripts = "  <script>\n" + between(faq, "    // Nav hamburger", "</body>", false);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const BLOG_CSS = `  <style>
    /* ── Blog ── */
    .blog-hero__meta { color: rgba(255,255,255,.65); font-size: 14px; margin-top: 4px; }
    .blog-hero__meta a { color: var(--gold-lt); text-decoration: none; }
    .crumbs { font-size: 13px; color: var(--sage); padding: 18px 0 0; }
    .crumbs a { color: var(--forest); text-decoration: none; }
    .crumbs a:hover { text-decoration: underline; }
    .post { padding: 36px 0 88px; }
    .post p, .post li { font-size: 17px; line-height: 1.8; color: #34443A; }
    .post p { margin-bottom: 18px; }
    .post h2 { font-size: clamp(25px, 3.4vw, 32px); margin: 44px 0 16px; }
    .post h3 { font-size: 21px; margin: 30px 0 10px; }
    .post ul, .post ol { margin: 0 0 20px 24px; }
    .post li { margin-bottom: 8px; }
    .post strong { color: var(--text); }
    .post a { color: var(--forest); font-weight: 600; }
    .post a:hover { color: var(--leaf); }
    .post .faq-cta a.btn-gold { color: var(--pine); }
    .post .faq-cta a.btn-outline { color: #fff; }
    .post figure { margin: 28px 0 32px; }
    .post figure img { width: 100%; height: auto; max-height: 520px; object-fit: cover; border-radius: var(--r-md); display: block; }
    .post figcaption { font-size: 14px; color: var(--sage); margin-top: 10px; line-height: 1.6; }
    .callout { background: var(--green-100); border-left: 4px solid var(--forest); border-radius: var(--r-sm); padding: 18px 22px; margin: 26px 0; }
    .callout p:last-child { margin-bottom: 0; }
    .table-wrap { overflow-x: auto; margin: 22px 0 28px; }
    .post table { width: 100%; border-collapse: collapse; font-size: 15px; }
    .post th, .post td { text-align: left; padding: 12px 14px; border-bottom: 1px solid var(--border); vertical-align: top; line-height: 1.6; }
    .post th { background: var(--cream); color: var(--pine); font-weight: 700; }
    .post-faq h3 { font-family: 'DM Sans', sans-serif; font-size: 18px; font-weight: 700; color: var(--pine); }
    .post-related { margin-top: 48px; padding-top: 28px; border-top: 1px solid var(--border); }
    .post-related h2 { margin-top: 0; font-size: 24px; }
    .post-related ul { list-style: none; margin-left: 0; }
    .blog-list { padding: 64px 24px 88px; display: grid; gap: 22px; }
    .blog-card { display: block; border: 1px solid var(--border); border-radius: var(--r-md); padding: 26px 28px; text-decoration: none; transition: var(--ease); background: #fff; }
    .blog-card:hover { border-color: var(--forest); box-shadow: var(--sh-md); transform: translateY(-2px); }
    .blog-card__tag { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--forest); }
    .blog-card h2 { font-size: 24px; margin: 8px 0 10px; }
    .blog-card p { font-size: 15.5px; line-height: 1.7; color: var(--sage); }
    .blog-card__more { display: inline-block; margin-top: 12px; font-size: 14px; font-weight: 700; color: var(--forest); }
    .blog-list .faq-cta { margin-top: 32px; }
    @media(max-width:768px) { .blog-list { padding: 44px 18px 60px; } }
    @media(max-width:480px) {
      .post p, .post li { font-size: 16px; }
      .blog-card { padding: 22px 20px; }
    }
  </style>
`;

const cta = (title, text) => `      <div class="faq-cta">
        <h2>${title}</h2>
        <p>${text}</p>
        <div class="faq-cta__btns">
          <a href="tel:7313137732" class="btn-gold">Call 731-313-7732</a>
          <a href="../#quote" class="btn-outline">Get a Free Quote</a>
        </div>
      </div>
`;

function niceDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

function page({ title, description, canonical, ogTitle, ogType, schema, hero, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${esc(ogTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${SITE}/og-image.jpg" />
${fontsCss}
  <script type="application/ld+json">
${JSON.stringify(schema, null, 2).replace(/</g, "\\u003c")}
  </script>
${mainCss}${BLOG_CSS}</head>
<body>

${promoNav}

${hero}
${body}
${footer}

${scripts}</body>
</html>
`;
}

const heroBlock = (eyebrow, h1, sub, meta = "") => `  <section class="page-hero">
    <div class="container">
      <div class="page-hero__eyebrow">${eyebrow}</div>
      <h1>${h1}</h1>
      <p>${sub}</p>${meta}
    </div>
  </section>
`;

// Plain-text version of an HTML headline, for schema and <meta>.
const plain = (s) => s.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&rsquo;/g, "'");

function buildPost(post) {
  const url = `${SITE}/blog/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": url + "#post",
        headline: plain(post.h1),
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        mainEntityOfPage: url,
        image: `${SITE}/${post.image || "og-image.jpg"}`,
        author: { "@type": "Person", "@id": AUTHOR_ID, name: "Walter Via", url: SITE + "/about" },
        publisher: { "@id": BUSINESS_ID },
        about: plain(post.tag),
        spatialCoverage: { "@type": "Place", name: "West Tennessee" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: SITE + "/blog/" },
          { "@type": "ListItem", position: 3, name: plain(post.h1), item: url },
        ],
      },
    ],
  };
  const meta = `\n      <p class="blog-hero__meta">By <a href="../about">Walter Via</a>, owner &middot; ${niceDate(post.date)}</p>`;
  const hero = heroBlock(post.tag, post.h1, post.sub, meta);

  let faqHtml = "";
  if (post.faq?.length) {
    const items = post.faq.map(([q, a]) => `        <h3>${q}</h3>\n        <p>${a}</p>\n`).join("");
    faqHtml = `      <div class="post-faq">\n        <h2>Common Questions</h2>\n${items}      </div>\n`;
  }

  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const related = others.map((p) => `          <li><a href="${p.slug}">${p.h1}</a></li>\n`).join("");
  const relatedHtml = `      <div class="post-related">\n        <h2>More From Our Blog</h2>\n        <ul>\n${related}          <li><a href="./">All posts &rarr;</a></li>\n        </ul>\n      </div>\n`;

  const body = `  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Home</a> &rsaquo; <a href="./">Blog</a> &rsaquo; ${post.tag}</nav>
  </div>
  <article class="post">
    <div class="container">
${post.body.replace(/^\n+|\n+$/g, "")}
${faqHtml}${cta(post.cta_title, post.cta_text)}${relatedHtml}    </div>
  </article>
`;
  return page({ title: post.title, description: post.description, canonical: url, ogTitle: plain(post.h1),
    ogType: "article", schema, hero, body });
}

function buildIndex() {
  const url = SITE + "/blog/";
  const sorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": url + "#blog",
    name: "West TN Lawn & Pest Blog",
    url,
    publisher: { "@id": BUSINESS_ID },
    blogPost: sorted.map((p) => ({ "@type": "BlogPosting", headline: plain(p.h1), url: `${SITE}/blog/${p.slug}`, datePublished: p.date })),
  };
  const cards = sorted.map((p) => `      <a class="blog-card" href="${p.slug}">
        <span class="blog-card__tag">${p.tag}</span>
        <h2>${p.h1}</h2>
        <p>${p.summary}</p>
        <span class="blog-card__more">Read the guide &rarr;</span>
      </a>
`).join("");
  const hero = heroBlock("Lawn &amp; Pest Tips", "West Tennessee Lawn Care &amp; Pest Control Blog",
    "Straight answers for Jackson and Madison County homeowners: when to treat, what to look for, and what actually works in our soil and climate.");
  const body = `  <div class="container blog-list">
${cards}${cta("Rather Have Us Handle It?", "Free lawn inspections across Jackson and West Tennessee. No contracts.")}  </div>
`;
  return page({
    title: "Lawn Care & Pest Control Blog | West TN Lawn & Pest, Jackson TN",
    description: "Lawn care and pest control tips for Jackson and West Tennessee: pre-emergent timing, winter weeds, Bermuda fertilizing, moles, fleas and ticks.",
    canonical: url, ogTitle: "West TN Lawn & Pest Blog", ogType: "website", schema, hero, body,
  });
}

const out = path.join(ROOT, "blog");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), buildIndex());
for (const p of POSTS) fs.writeFileSync(path.join(out, `${p.slug}.html`), buildPost(p));
console.log(`Built blog/index.html and ${POSTS.length} posts:`);
for (const p of POSTS) console.log(`  ${SITE}/blog/${p.slug}`);
