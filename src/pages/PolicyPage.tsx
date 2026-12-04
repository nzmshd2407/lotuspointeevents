import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { motion } from "framer-motion";

const policyTabs = [
  { label: "Terms", slug: "terms" },
  { label: "Privacy", slug: "privacy" },
  { label: "Refund", slug: "refund" },
  { label: "Accessibility", slug: "accessibility" },
  { label: "Cookies", slug: "cookies" },
];

export default function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("page_content")
        .select("title, content")
        .eq("slug", slug!)
        .maybeSingle();
      if (data) {
        setTitle(data.title);
        setContent(data.content);
      }
      setLoading(false);
    };
    fetchContent();
  }, [slug]);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={title ? `${title} | Lotus Pointe Executive Venue` : "Policies | Lotus Pointe Executive Venue"}
        description={title ? `Read the ${title} for Lotus Pointe Executive Venue in Arlington, TX.` : "Policies and terms for Lotus Pointe Executive Venue in Arlington, TX."}
        path={`/${slug}`}
        noindex={!loading && !content}
      />
      <Navigation />

      {/* Title */}
      <div className="pt-32 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="container mx-auto max-w-3xl px-6"
        >
          <h1
            className="text-3xl md:text-4xl text-foreground text-center tracking-tight leading-tight font-bold"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {title || "Policy"}
          </h1>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="container mx-auto max-w-3xl px-6">
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-border">
          {policyTabs.map((tab) => (
            <Link
              key={tab.slug}
              to={`/${tab.slug}`}
              className={`pb-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
                slug === tab.slug
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto max-w-3xl px-6 py-12 pb-20">
        {loading ? (
          <div className="flex flex-col items-center gap-4 py-20">
            <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            <p className="text-muted-foreground text-sm">Loading...</p>
          </div>
        ) : !content ? (
          <p className="text-muted-foreground text-center py-20">Page not found.</p>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="
              prose prose-base md:prose-lg max-w-none
              [&_h2]:font-sans [&_h2]:!font-bold [&_h2]:text-foreground [&_h2]:tracking-tight
              [&_h2]:text-[1.4rem] [&_h2]:md:text-[1.65rem] [&_h2]:mt-10 [&_h2]:mb-4
              [&_p]:text-foreground/80 [&_p]:leading-[1.85] [&_p]:text-[0.95rem] [&_p]:md:text-base [&_p]:my-4 [&_p]:font-normal
              [&_li]:text-foreground/80 [&_li]:text-[0.95rem] [&_li]:md:text-base [&_li]:leading-[1.85] [&_li]:my-1.5 [&_li]:font-normal
              [&_ul]:my-4 [&_ul]:marker:text-foreground/60
              [&_strong]:text-foreground [&_strong]:font-bold
              [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-primary/80
              [&_hr]:border-border/40 [&_hr]:my-10
            "
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkBreaks]}
              components={{
                h2: ({ children }) => (
                  <h2 style={{ fontFamily: "'Inter', sans-serif" }}>{children}</h2>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          </motion.article>
        )}
      </div>

      <Footer />
    </div>
  );
}
