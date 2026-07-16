import Link from "next/link";
import { ShieldCheck, TerminalSquare, Database, FileCode2, ArrowRight, ArrowUpRight } from "lucide-react";

const blogPosts = [
  {
    title: "Access Token và Refresh Token là gì?",
    url: "https://techstash.cobweb.id.vn/blog/access-token-va-refresh-token-la-gi",
    category: "Security",
    Icon: ShieldCheck
  },
  {
    title: "Semantic Versioning là gì? Hiểu rõ package.json",
    url: "https://techstash.cobweb.id.vn/blog/semantic-versioning-la-gi-hieu-ro-package-json",
    category: "DevOps",
    Icon: TerminalSquare
  },
  {
    title: "ACID trong Database là gì? Hiểu sâu Transaction",
    url: "https://techstash.cobweb.id.vn/blog/acid-trong-database-la-gi-hieu-sau-transaction",
    category: "Database",
    Icon: Database
  },
  {
    title: "Next.js App Router toàn tập: Kiến trúc thư mục",
    url: "https://techstash.cobweb.id.vn/blog/nextjs-app-router-toan-tap-kien-truc-thu-muc",
    category: "Next.js",
    Icon: FileCode2
  }
];

export function BlogSection() {
  return (
    <div className="space-y-6 pt-4">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-xs font-medium tracking-widest text-primary">
          {"// Featured Articles"}
        </h2>
        <Link 
          href="https://techstash.cobweb.id.vn/blog"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          Read more
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      
      <div className="flex flex-col border-t border-white/5">
        {blogPosts.map((post, index) => (
          <Link
            key={index}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-between gap-4 overflow-hidden border-b border-white/5 py-6 transition-colors hover:border-primary/30 sm:py-8"
          >
            {/* Left: Text */}
            <div className="relative z-10 flex flex-1 flex-col gap-2 transition-transform duration-500 ease-out group-hover:translate-x-2 sm:group-hover:translate-x-6">
              <p className="font-mono text-xs font-medium tracking-widest text-primary/60 transition-colors group-hover:text-primary">
                {`// ${post.category}`}
              </p>
              <h3 className="max-w-3xl text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-2xl md:text-3xl">
                {post.title}
              </h3>
            </div>
            
            {/* Right: Small Arrow Icon */}
            <div className="relative z-10 ml-4 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-500 group-hover:border-primary/30 group-hover:bg-primary/10 sm:size-12">
              <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary sm:size-5" />
            </div>

            {/* Giant Background Icon */}
            <div className="pointer-events-none absolute right-12 top-1/2 z-0 -translate-y-1/2 translate-x-12 rotate-12 scale-50 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-[0.03] sm:right-24">
              <post.Icon className="size-32 text-primary sm:size-48" strokeWidth={1} />
            </div>

            {/* Background Hover Effect */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  );
}
