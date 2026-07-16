import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const blogPosts = [
  {
    title: "Access Token và Refresh Token là gì?",
    description: "Tìm hiểu cơ chế hoạt động, sự khác biệt và cách triển khai an toàn cho Access Token và Refresh Token trong hệ thống xác thực người dùng.",
    url: "https://techstash.cobweb.id.vn/blog/access-token-va-refresh-token-la-gi",
    date: "12 Oct, 2023",
    readTime: "5 min read",
    category: "Security"
  },
  {
    title: "Semantic Versioning là gì? Hiểu rõ package.json",
    description: "Giải ngố về cách đánh phiên bản phần mềm theo chuẩn SemVer và ý nghĩa của các ký hiệu caret (^), tilde (~) trong package.json.",
    url: "https://techstash.cobweb.id.vn/blog/semantic-versioning-la-gi-hieu-ro-package-json",
    date: "05 Nov, 2023",
    readTime: "4 min read",
    category: "DevOps"
  },
  {
    title: "ACID trong Database là gì? Hiểu sâu Transaction",
    description: "Khám phá 4 thuộc tính cốt lõi (Atomicity, Consistency, Isolation, Durability) đảm bảo tính toàn vẹn của dữ liệu trong các hệ quản trị CSDL.",
    url: "https://techstash.cobweb.id.vn/blog/acid-trong-database-la-gi-hieu-sau-transaction",
    date: "20 Dec, 2023",
    readTime: "6 min read",
    category: "Database"
  },
  {
    title: "Next.js App Router toàn tập: Kiến trúc thư mục",
    description: "Hướng dẫn cấu trúc thư mục chuẩn, cách định tuyến và các khái niệm cốt lõi khi làm việc với Next.js App Router từ cơ bản đến nâng cao.",
    url: "https://techstash.cobweb.id.vn/blog/nextjs-app-router-toan-tap-kien-truc-thu-muc",
    date: "15 Jan, 2024",
    readTime: "8 min read",
    category: "Next.js"
  }
];

export function BlogSection() {
  return (
    <div className="space-y-4">
      <h2 className="font-mono text-xs font-medium tracking-widest text-primary">
        {"// Featured Articles"}
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {blogPosts.map((post, index) => (
          <Link
            key={index}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full flex-col justify-between rounded-2xl border bg-card p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg sm:p-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center rounded-md border border-primary/20 bg-primary/10 px-2 py-1 font-mono text-xs font-medium text-primary">
                  {post.category}
                </span>
                <ArrowUpRight className="size-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {post.description}
                </p>
              </div>
            </div>
            
            <div className="mt-6">
              <p className="font-mono text-xs font-medium text-muted-foreground/60">
                {`// ${post.date} • ${post.readTime}`}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
