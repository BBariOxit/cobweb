"use client";

import Image from "next/image";

export function DeepWorkCard() {
  return (
    <div className="group relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border bg-card shadow-md transition-all duration-500 hover:border-primary/50 hover:shadow-lg">
      <Image 
        src="/duck.gif" 
        alt="Duck Pixel Art Animation" 
        fill 
        unoptimized
        className="object-contain p-6 sm:p-10 transition-transform duration-700 ease-out group-hover:scale-110"
      />
    </div>
  );
}
