"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const blogPosts = [
  {
    id: "access-token",
    title: "Access Token và Refresh Token là gì?",
    description: "Tìm hiểu cơ chế hoạt động, sự khác biệt và cách triển khai an toàn cho Access Token và Refresh Token trong hệ thống xác thực người dùng.",
    url: "https://techstash.cobweb.id.vn/blog/access-token-va-refresh-token-la-gi",
    date: "12 Oct, 2023",
    readTime: "5 min read",
    category: "Security"
  },
  {
    id: "semver",
    title: "Semantic Versioning là gì? Hiểu rõ package.json",
    description: "Giải ngố về cách đánh phiên bản phần mềm theo chuẩn SemVer và ý nghĩa của các ký hiệu caret (^), tilde (~) trong package.json.",
    url: "https://techstash.cobweb.id.vn/blog/semantic-versioning-la-gi-hieu-ro-package-json",
    date: "05 Nov, 2023",
    readTime: "4 min read",
    category: "DevOps"
  },
  {
    id: "acid",
    title: "ACID trong Database là gì? Hiểu sâu Transaction",
    description: "Khám phá 4 thuộc tính cốt lõi (Atomicity, Consistency, Isolation, Durability) đảm bảo tính toàn vẹn của dữ liệu trong các hệ quản trị CSDL.",
    url: "https://techstash.cobweb.id.vn/blog/acid-trong-database-la-gi-hieu-sau-transaction",
    date: "20 Dec, 2023",
    readTime: "6 min read",
    category: "Database"
  },
  {
    id: "nextjs-router",
    title: "Next.js App Router toàn tập: Kiến trúc thư mục",
    description: "Hướng dẫn cấu trúc thư mục chuẩn, cách định tuyến và các khái niệm cốt lõi khi làm việc với Next.js App Router từ cơ bản đến nâng cao.",
    url: "https://techstash.cobweb.id.vn/blog/nextjs-app-router-toan-tap-kien-truc-thu-muc",
    date: "15 Jan, 2024",
    readTime: "8 min read",
    category: "Next.js"
  }
];

export function BlogSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      <h2 className="font-mono text-xs font-medium tracking-widest text-primary">
        {"// Featured Articles"}
      </h2>
      
      <div className="flex h-[450px] flex-col gap-3 md:h-[340px] md:flex-row md:gap-4">
        {blogPosts.map((post, index) => {
          const isActive = activeIndex === index;
          
          return (
            <motion.div
              key={post.id}
              layout
              onHoverStart={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "group relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border transition-colors duration-500",
                isActive 
                  ? "border-primary bg-card shadow-lg" 
                  : "border-border/50 bg-card/30 hover:bg-card/60"
              )}
              initial={false}
              animate={{
                flex: isActive ? 3 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 25,
              }}
            >
              {/* Content Container */}
              <div className="flex h-full flex-col justify-between p-4 md:p-6">
                
                {/* Top: Category & Icon */}
                <div className="flex shrink-0 items-center justify-between">
                  <motion.span 
                    layout="position"
                    className={cn(
                      "inline-flex max-w-[80px] md:max-w-none items-center overflow-hidden text-ellipsis whitespace-nowrap rounded-md border px-2 py-1 font-mono text-[10px] font-medium transition-colors duration-500 sm:text-xs",
                      isActive 
                        ? "border-primary/20 bg-primary/10 text-primary" 
                        : "border-border/50 bg-background/50 text-muted-foreground"
                    )}
                  >
                    {post.category}
                  </motion.span>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-full bg-primary/10 p-2 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        <ArrowUpRight className="size-4" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom: Title & Description */}
                <motion.div layout="position" className="mt-auto flex flex-col justify-end">
                  <h3 className={cn(
                    "font-bold leading-snug transition-colors duration-500",
                    isActive 
                      ? "mb-3 text-lg text-primary md:text-xl" 
                      : "text-sm text-muted-foreground group-hover:text-foreground line-clamp-2 md:line-clamp-3"
                  )}>
                    {post.title}
                  </h3>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                          {post.description}
                        </p>
                        <p className="font-mono text-[10px] font-medium text-muted-foreground/60 sm:text-xs">
                          {`// ${post.date} • ${post.readTime}`}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

              </div>

              {/* Clickable Overlay */}
              {isActive && (
                <Link 
                  href={post.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10"
                  aria-label={`Read ${post.title}`}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
