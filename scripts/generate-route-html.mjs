import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";

const root = "dist";
// Stable, publicly accessible landscape image for link previews.
copyFileSync("src/assets/city-bg.jpg", join(root, "social-preview.jpg"));
const template = readFileSync(join(root, "index.html"), "utf8");
const posts = JSON.parse(readFileSync("src/data/blog-posts.json", "utf8"));
const slugs = new Set();
for (const post of posts) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || slugs.has(post.slug) || !/^\d{4}-\d{2}-\d{2}$/.test(post.date) || !post.title || !post.description || !post.intro || !post.sections?.length || !post.sources?.length) {
    throw new Error("Invalid or duplicate blog post: " + post.slug);
  }
  slugs.add(post.slug);
}
const lendingPages = JSON.parse(readFileSync("src/data/lending-pages.json", "utf8"));
const pages = [
  ...lendingPages.map(page => ["/" + page.slug, page.title + " | Y2K Lending", page.description]),
  ["/blog", "Michigan Real Estate & Lending Blog | Y2K Lending", "Michigan real estate market updates, mortgage rate trends, and private lending insights for Metro Detroit and surrounding counties."],
  ...posts.map(post => ["/blog/" + post.slug, post.title + " | Y2K Lending", post.description]),
  ["/", "Hard Money Lending in Metro Detroit & Michigan | Y2K Lending", "Explore private real estate financing for Metro Detroit and Michigan investors through Y2K Lending, including fix-and-flip loans, bridge loans and transactional funding."],
  ["/what-we-offer", "Fix-and-Flip & Bridge Loans in Michigan | Y2K Lending", "Explore Michigan real estate financing, including fix-and-flip loans, bridge loans, transactional funding for double closings, and asset-based lending."],
  ["/lending-process", "Real Estate Investment Loan Process | Y2K Lending", "Learn how to request investment property financing with Y2K Lending, from your initial inquiry and property review to loan terms and closing."],
  ["/why-choose-us", "Private Real Estate Lending in Michigan | Y2K Lending", "Learn about Y2K Lending's approach to private real estate financing for Michigan investors, with a focus on communication, property evaluation, and execution."],
  ["/loan-request", "Request a Michigan Investment Property Loan | Y2K Lending", "Submit your Michigan real estate loan inquiry. Share the property address, requested loan amount, project details, exit strategy, and funding timeline."],
  ["/hard-money-lenders-metro-detroit", "Metro Detroit Hard Money Lenders | Y2K Lending", "Private real estate financing for Metro Detroit investors in Oakland, Macomb and Wayne counties, plus nearby communities. Explore fix-and-flip, bridge and transactional funding."],
  ["/hard-money-lending-michigan", "Michigan Hard Money Loans & Private Lending | Y2K Lending", "Explore hard money lending for Michigan investment properties, including Metro Detroit. Learn about fix-and-flip financing, bridge loans, and preparing a loan inquiry."]
];
const escapeHtml = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const renderablePages = {
  ...Object.fromEntries(lendingPages.map(page => ["/" + page.slug, "/src/pages/LendingDetail.tsx"])),
  "/blog": "/src/pages/Blog.tsx",
  ...Object.fromEntries(posts.map(post => ["/blog/" + post.slug, "/src/pages/Blog.tsx"])),
  "/": "/src/pages/Home.tsx",
  "/what-we-offer": "/src/pages/WhatWeOffer.tsx",
  "/lending-process": "/src/pages/LendingProcess.tsx",
  "/why-choose-us": "/src/pages/WhyChooseUs.tsx",
  "/loan-request": "/src/pages/LoanRequest.tsx",
  "/hard-money-lenders-metro-detroit": "/src/pages/HardMoneyDetroit.tsx",
  "/hard-money-lending-michigan": "/src/pages/HardMoneyMichigan.tsx"
};
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
for (const [route, title, description] of pages) {
  const url = "https://www.y2klending.com" + route;
  let html = template
    .replace(/<title>[^<]*<\/title>/, "<title>" + escapeHtml(title) + "</title>")
    .replace(/(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + escapeHtml(description) + b)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + url + b)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, (_, a, b) => a + url + b)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, (_, a, b) => a + escapeHtml(title) + b)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_, a, b) => a + escapeHtml(title) + b)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, (_, a, b) => a + escapeHtml(description) + b)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_, a, b) => a + escapeHtml(description) + b);
  const post = posts.find(post => route === "/blog/" + post.slug);
  if (post) {
    const schema = { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, author: { "@type": "Organization", name: "Y2K Lending", url: "https://www.y2klending.com/" }, publisher: { "@type": "Organization", name: "Y2K Lending", url: "https://www.y2klending.com/" }, mainEntityOfPage: url };
    html = html.replace("</head>", '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll("<", "\\u003c") + '</script></head>');
  }
  if (renderablePages[route]) {
    const { default: Page } = await vite.ssrLoadModule(renderablePages[route]);
    const content = renderToString(React.createElement(MemoryRouter, { initialEntries: [route] }, React.createElement(Page)));
    if (!content.includes("<main")) throw new Error("SSR content missing main element for " + route);
    html = html.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>');
  }
  if (route === "/") {
    // The homepage is the root index file, not a nested route.
    writeFileSync(join(root, "index.html"), html);
  } else {
    const directory = join(root, route.slice(1));
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, "index.html"), html);
  }
}
} finally { await vite.close(); }
const sitemap = readFileSync("public/sitemap.xml", "utf8").replace("</urlset>", [
  ...lendingPages.map(page => '  <url><loc>https://www.y2klending.com/' + escapeHtml(page.slug) + '</loc></url>'),
  '  <url><loc>https://www.y2klending.com/blog</loc></url>',
  ...posts.map(post => '  <url><loc>https://www.y2klending.com/blog/' + escapeHtml(post.slug) + '</loc><lastmod>' + escapeHtml(post.date) + '</lastmod></url>'),
  "</urlset>"
].join("\n"));
writeFileSync(join(root, "sitemap.xml"), sitemap);
console.log("Generated crawlable HTML for " + pages.length + " pages, including public informational page SSR.");
