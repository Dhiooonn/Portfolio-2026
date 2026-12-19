"use client";

import React from "react";
import Image from "next/image";

interface CardProps {
  index: string;
  title: string;
  category: string;
  year: string;
  imageSrc?: string;
  videoSrc?: string;
  coverType?: "image" | "video" | string;
  href?: string;
}

export default function Card({
  index,
  title,
  category,
  year,
  imageSrc,
  videoSrc,
  coverType,
  href = "#",
}: CardProps) {
  const isVideo = (coverType === "video" || (!coverType && !!videoSrc)) && !!videoSrc;

  return (
    <a href={href} className="group block w-full">
      {/* Thumbnail */}
      <div className="relative w-full aspect-[4/3] bg-card-bg overflow-hidden mb-6">
        {isVideo ? (
          <video
            src={videoSrc}
            poster={imageSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full bg-border-brand/20 flex items-center justify-center text-text-secondary font-mori">
            No Media
          </div>
        )}
      </div>

      {/* Metadata Row */}
      <div className="flex items-start justify-between w-full font-mori">
        <span className="text-sm text-text-secondary select-none">
          [{index}]
        </span>
        <div className="flex flex-col">
          <h4 className="text-body font-semibold text-text-primary leading-none mb-1 group-hover:text-text-secondary transition-colors duration-300">
            {title}
          </h4>
          <span className="text-sm text-text-secondary">{category}</span>
        </div>
        <span className="text-sm text-text-secondary">{year}</span>
      </div>
    </a>
  );
}
