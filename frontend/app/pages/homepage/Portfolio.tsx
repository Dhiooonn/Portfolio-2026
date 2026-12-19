"use client";

import React from "react";
import Container from "../../components/ui/Container";
import Badge from "../../components/ui/BadgeSection";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { urlFor } from "@/lib/sanity";
import type { SanityImageSource } from "@sanity/image-url";

interface Project {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  category?: string;
  year?: string;
  thumbnail?: SanityImageSource;
  coverType?: string;
  videoUrl?: string;
}

interface PortfolioProps {
  projects?: Project[];
}

const cardAspectClasses = [
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[4/3]",
  "aspect-square",
];

export default function Portfolio({ projects = [] }: PortfolioProps) {
  const displayedProjects = projects.slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="portfolio" className="py-24 bg-bg-brand">
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <Badge className="mb-6">Project</Badge>
            <h2 className="text-section-title font-mori font-medium tracking-tight text-text-primary leading-[1.08]">
              Turning ideas into <br /> real digital experiences.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-end justify-end gap-6">
            <Link
              href="/portfolio"
              className="text-[13px] md:text-[14px] font-mori font-medium text-text-primary hover:text-text-secondary transition-colors duration-300 whitespace-nowrap underline-offset-4 hover:underline"
            >
              View all
            </Link>
          </div>
        </div>

        {/* Editorial 4-Column Staggered Project Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr_1.2fr] gap-x-5 gap-y-12 items-start"
        >
          {displayedProjects.map((project, idx) => {
            const imageSrc = project.thumbnail
              ? urlFor(project.thumbnail).url()
              : undefined;
            const isVideo =
              (project.coverType === "video" ||
                (!project.coverType && !!project.videoUrl)) &&
              !!project.videoUrl;
            const aspectClass =
              cardAspectClasses[idx % cardAspectClasses.length];
            const subtitle =
              project.description ||
              [project.category, project.year].filter(Boolean).join(" · ");

            return (
              <motion.div key={project._id || idx} variants={itemVariants}>
                <a
                  href={`/portfolio/${project.slug}`}
                  className="group block w-full font-mori"
                >
                  {/* Media */}
                  <div
                    className={`relative w-full ${aspectClass} bg-card-bg overflow-hidden mb-3.5`}
                  >
                    {isVideo ? (
                      <video
                        src={project.videoUrl}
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
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full bg-border-brand/20 flex items-center justify-center text-text-secondary text-sm">
                        No Media
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <h3 className="text-[14px] md:text-[15px] font-medium text-text-primary leading-snug mb-1.5 group-hover:text-text-secondary transition-colors duration-300">
                    {project.title}
                  </h3>
                  {subtitle && (
                    <p className="text-[12px] md:text-[13px] text-text-secondary leading-relaxed line-clamp-2 mb-8">
                      {subtitle}
                    </p>
                  )}
                  <span className="inline-block text-[12px] font-medium text-text-primary underline-offset-4 group-hover:underline">
                    View project
                  </span>
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
