import { Link, useLocation } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import bgOffer from "@/assets/bg-offer.jpg";
import pages from "@/data/lending-pages.json";
import NotFound from "./NotFound";

const button = "inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary-dark font-semibold transition-colors";
const textLink = "text-primary underline underline-offset-4 font-semibold";

export default function LendingDetail() {
  const { pathname } = useLocation();
  const page = pages.find(p => "/" + p.slug === pathname.replace(/\/+$/, ""));
  if (!page) return <NotFound />;
  const area = page.kind === "area";
  const other = pages.filter(p => p.kind === (area ? "loan" : "area"));
  return (
    <PageLayout>
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={bgOffer} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-background" />
        </div>
        <div className="relative section-container max-w-4xl text-center">
          <Link to={area ? "/hard-money-lenders-metro-detroit" : "/what-we-offer"} className={textLink}>{area ? "Metro Detroit Lending" : "Financing Options"}</Link>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mt-6 mb-6">{page.title}</h1>
          <p className="text-body-lg mb-8">{page.intro}</p>
          <Link to="/loan-request" className={button}>Submit a Loan Request</Link>
        </div>
      </section>
      <section className="section-padding bg-background">
        <div className="section-container grid lg:grid-cols-[1fr_340px] gap-10 items-start">
          <div>
            {page.sections.map(section => (
              <section key={section.heading} className="mb-9">
                <h2 className="heading-card mb-4">{section.heading}</h2>
                <p className="text-body">{section.text}</p>
              </section>
            ))}
            {page.resource && <p className="text-body mb-8">Local resource: <a className={textLink} href={page.resource.url} target="_blank" rel="noopener noreferrer">{page.resource.name}</a>.</p>}
          </div>
          <aside className="card-elevated border border-border">
            <h2 className="heading-card mb-5">Prepare your inquiry</h2>
            <ul className="list-disc pl-5 space-y-4 text-muted-foreground leading-relaxed">{page.checklist.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="text-sm text-muted-foreground mt-6 mb-6">Information to have ready, not a published underwriting standard. Financing is reviewed individually.</p>
            <Link to="/loan-request" className={button}>Discuss your deal</Link>
          </aside>
        </div>
      </section>
      <section className="section-padding bg-muted">
        <div className="section-container max-w-4xl">
          <h2 className="heading-section mb-8">Frequently asked questions</h2>
          <div className="space-y-5">{page.faq.map(item => <div className="card-elevated" key={item.question}><h3 className="heading-card mb-3">{item.question}</h3><p className="text-body">{item.answer}</p></div>)}</div>
        </div>
      </section>
      <section className="section-padding">
        <div className="section-container max-w-5xl">
          <h2 className="heading-section mb-6">{area ? "Explore financing options" : "Explore local Michigan lending"}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {other.map(item => <Link key={item.slug} to={"/" + item.slug} className="rounded-xl border border-border bg-card p-5 font-semibold hover:text-primary hover:border-primary transition-colors">{item.label}</Link>)}
          </div>
          <div className="border-t border-border pt-6 flex flex-wrap items-center gap-6">
            <Link className={button} to="/loan-request">Submit a Loan Request</Link>
            <Link className={textLink} to="/lending-process">Lending process</Link>
            <Link className={textLink} to="/blog">Market insights</Link>
          </div>
          <p className="text-sm text-muted-foreground mt-6">An inquiry is not an approval or commitment to fund. Terms, costs, eligibility and availability are discussed individually.</p>
        </div>
      </section>
    </PageLayout>
  );
}
