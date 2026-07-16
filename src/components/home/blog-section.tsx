import Link from "next/link";
import { ShieldCheck, TerminalSquare, Database, FileCode2, ArrowRight } from "lucide-react";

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
    <div className="space-y-4">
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
      
      <div className="grid gap-6 lg:grid-cols-2">
        {blogPosts.map((post, index) => (
          <Link
            key={index}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-between gap-6 rounded-2xl border border-transparent bg-card p-5 shadow-md ring-1 ring-inset ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-primary sm:p-6"
          >
            <div className="z-10 flex flex-col justify-center space-y-2.5">
              <p className="font-mono text-xs font-medium tracking-widest text-primary">
                {`// ${post.category}`}
              </p>
              <h3 className="line-clamp-2 max-w-[22ch] text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-primary sm:text-xl">
                {post.title}
              </h3>
            </div>
            
            <post.Icon 
              strokeWidth={1.25} 
              className="relative mr-6 size-16 shrink-0 text-primary/40 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:scale-110 group-hover:text-primary sm:mr-10 sm:size-20" 
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
