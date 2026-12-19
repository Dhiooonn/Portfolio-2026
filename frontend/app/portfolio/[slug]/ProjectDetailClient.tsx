"use client";

import React from "react";
import Container from "@/app/components/ui/Container";
import Badge from "@/app/components/ui/BadgeSection";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";
import type { SanityImageSource } from "@sanity/image-url";

interface ProblemSection {
  title?: string;
  description?: string;
  descriptionLeft?: string;
  descriptionRight?: string;
}

type GoalsImage = SanityImageSource & {
  caption?: string;
};

interface GoalsSection {
  title?: string;
  description?: string;
  descriptionLeft?: string;
  descriptionRight?: string;
  images?: GoalsImage[];
}

interface Project {
  _id: string;
  title: string;
  slug: string;
  category?: string;
  year?: string;
  description?: string;
  thumbnail?: SanityImageSource;
  coverType?: string;
  videoUrl?: string;
  techStack?: string[];
  github?: string;
  demo?: string;
  gallery?: SanityImageSource[];
  problem?: ProblemSection;
  goals?: GoalsSection;
}

interface ProjectDetailClientProps {
  project: Project;
}

export default function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const problemTitle = project.problem?.title || "Problem";
  const problemDescription =
    project.problem?.description ||
    [project.problem?.descriptionLeft, project.problem?.descriptionRight]
      .filter(Boolean)
      .join("\n\n") ||
    "Jelaskan inti permasalahan, tantangan pengguna, atau kendala desain yang ditemukan pada project ini melalui Sanity Studio.";

  const goalsTitle = project.goals?.title || "Goals";
  const goalsDescription =
    project.goals?.description ||
    [project.goals?.descriptionLeft, project.goals?.descriptionRight]
      .filter(Boolean)
      .join("\n\n") ||
    "Tambahkan rincian tujuan utama, strategi desain, serta hasil yang ingin dicapai pada project ini melalui Sanity Studio.";

  const goalsPhotos = Array.from({ length: 3 }).map((_, idx) => {
    const img = project.goals?.images?.[idx];
    const hasAsset =
      typeof img === "object" && img !== null && "asset" in img && Boolean(img.asset);
    const caption =
      typeof img === "object" && img !== null && "caption" in img
        ? img.caption
        : undefined;
    return {
      url: hasAsset ? urlFor(img).url() : null,
      caption,
    };
  });
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  // Prepare gallery items array matching 3 Instagram Feed posts (aspect 4:5)
  const rawGallery = project.gallery || [];

  const galleryItems = Array.from({ length: 3 }).map((_, idx) => {
    const item = rawGallery[idx];
    const hasAsset =
      typeof item === "object" && item !== null && "asset" in item && Boolean(item.asset);
    const itemUrl = hasAsset ? urlFor(item).url() : null;

    // First card can be the cover video if coverType === "video"
    const isVideo = idx === 0 && project.coverType === "video" && !!project.videoUrl;
    
    // Fallback logic for media url
    const fallbackUrl = project.thumbnail ? urlFor(project.thumbnail).url() : null;
    const mediaUrl = itemUrl || (idx === 0 ? fallbackUrl : null);

    return {
      id: idx,
      url: mediaUrl,
      isVideo,
      videoUrl: project.videoUrl,
    };
  });

  return (
    <div className="w-full">
      <Container>
        {/* Subheading & Title */}
        <div className="mb-12">
          <Badge className="mb-6">Project</Badge>
          <h1 className="text-hero font-mori font-medium tracking-tight text-text-primary leading-[0.9] -ml-1">
            {project.title}
          </h1>
        </div>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-20 font-mori">
          {/* Tech Stack column */}
          <div className="lg:col-span-7">
            <h2 className="text-body font-semibold text-text-primary mb-4 select-none">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.techStack && project.techStack.length > 0 ? (
                project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 border border-border-brand/40 bg-card-bg/40 text-text-secondary rounded-full text-[13px] font-medium tracking-tight select-none"
                  >
                    {tech}
                  </span>
                ))
              ) : (
                <span className="text-sm text-text-secondary italic">
                  Not specified
                </span>
              )}
            </div>
          </div>

          {/* Description & Links column */}
          <div className="lg:col-span-5">
            <p className="text-sm md:text-body text-text-secondary leading-relaxed mb-8 whitespace-pre-line">
              {project.description ||
                "A custom digital experience crafted using precise design principles and robust engineering to deliver a responsive, performant interface."}
            </p>

            {/* Links List */}
            <div className="flex flex-col border-t border-border-brand/40">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-between items-center py-4 border-b border-border-brand/40 text-body text-text-primary hover:text-text-secondary transition-colors duration-300 group"
                >
                  <span>Github Repository</span>
                  <ArrowUpRight
                    size={18}
                    className="text-text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                  />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-between items-center py-4 border-b border-border-brand/40 text-body text-text-primary hover:text-text-secondary transition-colors duration-300 group"
                >
                  <span>Live Website</span>
                  <ArrowUpRight
                    size={18}
                    className="text-text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                  />
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Instagram Feed Style Gallery Grid (3 Columns, 4:5 Aspect Ratio, No Border, No Label) */}
      <Container className="mb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full"
        >
          {galleryItems.map((item) => (
            <motion.div key={item.id} variants={itemVariants} className="flex flex-col">
              {/* Instagram Feed Card Box (4:5 Aspect Ratio, No Border) */}
              <div className="relative w-full aspect-[4/5] bg-card-bg overflow-hidden group cursor-pointer">
                {item.isVideo && item.videoUrl ? (
                  <video
                    src={item.videoUrl}
                    poster={item.url || undefined}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : item.url ? (
                  <Image
                    src={item.url}
                    alt={`${project.title} - Frame ${item.id + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="w-full h-full bg-border-brand/10 flex items-center justify-center text-text-secondary/60 text-xs font-mori select-none">
                    No Media Frame
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>

      {/* Problem Section (Title & Description stacked on the right) */}
      <section className="py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start font-mori"
          >
            <div className="hidden lg:block lg:col-span-7" />
            <div className="lg:col-span-5 flex flex-col">
              <h2 className="text-section-title font-mori font-medium tracking-tight text-text-primary leading-[1.08] mb-8">
                {problemTitle}
              </h2>
              <p className="text-sm md:text-body text-text-secondary leading-relaxed whitespace-pre-line">
                {problemDescription}
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Goals Section (Left 7 cols 2+1 images, Right sticky 5 cols title + single description) */}
      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start font-mori">
            {/* Left Side: 2 Top Portrait + 1 Bottom Wide */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-6 lg:gap-8 items-start">
              {/* Top Left Image */}
              <div>
                <div className="relative w-full aspect-[4/5] bg-card-bg overflow-hidden group">
                  {goalsPhotos[0].url ? (
                    <Image
                      src={goalsPhotos[0].url}
                      alt={
                        goalsPhotos[0].caption ||
                        `${project.title} - ${goalsTitle} 1`
                      }
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-border-brand/10 flex items-center justify-center text-text-secondary/60 text-xs select-none">
                      No Image
                    </div>
                  )}
                </div>
                {goalsPhotos[0].caption && (
                  <p className="text-[11px] text-text-secondary mt-2 leading-snug">
                    {goalsPhotos[0].caption}
                  </p>
                )}
              </div>

              {/* Top Right Image */}
              <div>
                <div className="relative w-full aspect-[4/5] bg-card-bg overflow-hidden group">
                  {goalsPhotos[1].url ? (
                    <Image
                      src={goalsPhotos[1].url}
                      alt={
                        goalsPhotos[1].caption ||
                        `${project.title} - ${goalsTitle} 2`
                      }
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-border-brand/10 flex items-center justify-center text-text-secondary/60 text-xs select-none">
                      No Image
                    </div>
                  )}
                </div>
                {goalsPhotos[1].caption && (
                  <p className="text-[11px] text-text-secondary mt-2 leading-snug">
                    {goalsPhotos[1].caption}
                  </p>
                )}
              </div>

              {/* Bottom Wide Image (spans 2 columns) */}
              <div className="col-span-2">
                <div className="relative w-full aspect-[16/9] bg-card-bg overflow-hidden group">
                  {goalsPhotos[2].url ? (
                    <Image
                      src={goalsPhotos[2].url}
                      alt={
                        goalsPhotos[2].caption ||
                        `${project.title} - ${goalsTitle} 3`
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-border-brand/10 flex items-center justify-center text-text-secondary/60 text-xs select-none">
                      No Image
                    </div>
                  )}
                </div>
                {goalsPhotos[2].caption && (
                  <p className="text-[11px] text-text-secondary mt-2 leading-snug">
                    {goalsPhotos[2].caption}
                  </p>
                )}
              </div>
            </div>

            {/* Right Side: Title + Stacked Description (lg:col-span-5, sticky on scroll) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col">
              <h2 className="text-section-title font-mori font-medium tracking-tight text-text-primary leading-[1.08] mb-8">
                {goalsTitle}
              </h2>
              <p className="text-sm md:text-body text-text-secondary leading-relaxed whitespace-pre-line">
                {goalsDescription}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
