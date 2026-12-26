import { Link, useLocation } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import postsData from "@/data/blog-posts.json";

type Post = {
  slug: string; title: string; description: string; date: string; category: string; region: string; intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { name: string; url: string }[];
};
const posts: Post[] = [...postsData].sort((a, b) => b.date.localeCompare(a.date));
const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T12:00:00Z"));
const ctaClass = "inline-flex items-center justify-center px-6 py-3 font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-dark transition-colors";
const slugPath = (slug: string) => "/blog/" + slug;

export default function Blog() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "");
  const post = posts.find(p => slugPath(p.slug) === path);
  if (path === "/blog") return (
    <PageLayout>
      <section className="section-padding bg-muted">
        <div className="section-container max-w-4xl text-center">
          <span className="badge-accent mb-5">Market Insights</span>
          <h1 className="heading-display mb-6">Real Estate & Lending Blog</h1>
          <p className="text-body-lg">Michigan housing market updates, mortgage rate news, and financing insights for real estate investors across Metro Detroit and beyond.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="section-container">
          <h2 className="heading-section mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(p => (
              <article key={p.slug} className="card-elevated flex flex-col border border-border">
                <p className="text-sm text-primary font-semibold mb-3">{p.category} · {p.region}</p>
                <time dateTime={p.date} className="text-sm text-muted-foreground mb-3">{formatDate(p.date)}</time>
                <h3 className="heading-card mb-4"><Link className="hover:text-primary" to={slugPath(p.slug)}>{p.title}</Link></h3>
                <p className="text-base text-muted-foreground mb-6 flex-1">{p.description}</p>
                <Link className="text-primary font-semibold underline underline-offset-4" to={slugPath(p.slug)}>Read article</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
  if (!post) return <PageLayout><section className="section-padding"><div className="section-container"><h1 className="heading-section mb-6">Article not found</h1><Link to="/blog" className={ctaClass}>Browse articles</Link></div></section></PageLayout>;
  return (
    <PageLayout>
      <article className="section-padding">
        <div className="section-container max-w-4xl">
          <Link to="/blog" className="text-primary font-semibold underline underline-offset-4">All articles</Link>
          <p className="text-primary font-semibold mt-8 mb-4">{post.category} · {post.region}</p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">{post.title}</h1>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground border-b border-border pb-8 mb-8">
            <span>Y2K Lending</span><time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
          <p className="text-body-lg mb-10">{post.intro}</p>
          {post.sections.map(section => <section key={section.heading} className="mb-10">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold mb-4">{section.heading}</h2>
            {section.paragraphs.map((paragraph, index) => <p key={index} className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">{paragraph}</p>)}
          </section>)}
          <section className="border-t border-border pt-8 mb-10">
            <h2 className="heading-card mb-4">Sources</h2>
            <ul className="space-y-3">{post.sources.map(source => <li key={source.url}><a href={source.url} className="text-primary underline break-words" target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}</ul>
            <p className="text-sm text-muted-foreground mt-6">Market information is for general informational purposes. Published market rates are not Y2K Lending quotes, guarantees, or offers of financing.</p>
          </section>
          <section className="card-elevated border border-border">
            <h2 className="heading-card mb-4">Discuss your Michigan real estate investment</h2>
            <p className="text-muted-foreground mb-6">Explore financing options or contact our team about your transaction.</p>
            <div className="flex flex-wrap gap-5 items-center"><Link to="/loan-request" className={ctaClass}>Submit a Loan Request</Link><Link to="/what-we-offer" className="text-primary font-semibold underline">View financing options</Link><Link to="/hard-money-lenders-metro-detroit" className="text-primary font-semibold underline">Metro Detroit hard money lending</Link></div>
          </section>
          {posts.some(p => p.slug !== post.slug) && <section className="mt-12"><h2 className="heading-card mb-5">More market insights</h2><ul className="space-y-3">{posts.filter(p=>p.slug!==post.slug).slice(0,3).map(p=><li key={p.slug}><Link className="text-primary underline" to={slugPath(p.slug)}>{p.title}</Link></li>)}</ul></section>}
        </div>
      </article>
    </PageLayout>
  );
}
