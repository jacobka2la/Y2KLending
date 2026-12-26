import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import posts from "@/data/blog-posts.json";
import lendingPages from "@/data/lending-pages.json";

const metadata: Record<string, [string, string]> = {
  ...Object.fromEntries(lendingPages.map(page => ["/" + page.slug, [page.title + " | Y2K Lending", page.description] as [string, string]])),
  "/blog": ["Michigan Real Estate & Lending Blog | Y2K Lending", "Michigan real estate market updates, mortgage rate trends, and private lending insights for Metro Detroit and surrounding counties."],
  ...Object.fromEntries(posts.map(post => ["/blog/" + post.slug, [post.title + " | Y2K Lending", post.description] as [string, string]])),
  "/": ["Hard Money Lending in Metro Detroit & Michigan | Y2K Lending", "Explore private real estate financing for Metro Detroit and Michigan investors through Y2K Lending, including fix-and-flip loans, bridge loans and transactional funding."],
  "/what-we-offer": ["Fix-and-Flip & Bridge Loans in Michigan | Y2K Lending", "Explore Michigan real estate financing, including fix-and-flip loans, bridge loans, transactional funding for double closings, and asset-based lending."],
  "/lending-process": ["Real Estate Investment Loan Process | Y2K Lending", "Learn how to request investment property financing with Y2K Lending, from your initial inquiry and property review to loan terms and closing."],
  "/why-choose-us": ["Private Real Estate Lending in Michigan | Y2K Lending", "Learn about Y2K Lending's approach to private real estate financing for Michigan investors, with a focus on communication, property evaluation, and execution."],
  "/loan-request": ["Request a Michigan Investment Property Loan | Y2K Lending", "Submit your Michigan real estate loan inquiry. Share the property address, requested loan amount, project details, exit strategy, and funding timeline."],
  "/hard-money-lenders-metro-detroit": ["Metro Detroit Hard Money Lenders | Y2K Lending", "Private real estate financing for Metro Detroit investors in Oakland, Macomb and Wayne counties, plus nearby communities. Explore fix-and-flip, bridge and transactional funding."],
  "/hard-money-lending-michigan": ["Michigan Hard Money Loans & Private Lending | Y2K Lending", "Explore hard money lending for Michigan investment properties, including Metro Detroit. Learn about fix-and-flip financing, bridge loans, and preparing a loan inquiry."],
};

export default function CanonicalUrl() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const url = `https://www.y2klending.com${path}`;
    const [title, description] = metadata[path] ?? ["Page Not Found | Y2K Lending", "The requested page could not be found."];
    document.title = title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", description);
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", title);
    }
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute("href", url);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute("content", url);
  }, [pathname]);

  return null;
}
