"use client";

import React from "react";
import Container from "@/app/components/ui/Container";
import Badge from "@/app/components/ui/BadgeSection";
import { motion } from "framer-motion";
import { ExperienceItem } from "@/data/experience";

interface ExperienceClientProps {
  experiences?: ExperienceItem[];
}

export default function ExperienceClient({
  experiences = [],
}: ExperienceClientProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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

  return (
    <section>
      {/* Header Container */}
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-20">
          <div className="lg:col-span-8">
            <Badge className="mb-6">Experiences</Badge>
            <h1 className="text-section-title font-mori font-medium tracking-tight text-text-primary leading-tight">
              Experience that shapes <br /> my design thinking.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm md:text-body text-text-secondary leading-relaxed lg:text-right">
              Each project reflects my approach to problem-solving, usability,
              and thoughtful digital execution.
            </p>
          </div>
        </div>
      </Container>

      {/* Experience List (Full Width wrapper) */}
      {experiences.length > 0 ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="border-t border-border-brand/35 flex flex-col w-full"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.title}-${index}`}
              variants={itemVariants}
              className="border-b border-border-brand/35 transition-colors duration-500 hover:bg-card-bg group w-full"
            >
              <Container className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Side: Job Info */}
                <div className="lg:col-span-8 flex flex-col">
                  <h2 className="text-card-title font-mori font-medium text-text-primary leading-snug">
                    {exp.title}
                  </h2>
                  {(exp.company || exp.employmentType) && (
                    <div className="text-[14px] text-text-primary/80 font-medium mt-1">
                      {exp.company}
                      {exp.company && exp.employmentType && " · "}
                      {exp.employmentType}
                    </div>
                  )}
                  <span className="text-[14px] text-text-secondary font-normal mt-1 mb-3 block">
                    {exp.duration}
                  </span>
                  <p className="text-[14px] md:text-body text-text-secondary leading-relaxed max-w-full whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>

                {/* Right Side: Big Year Range */}
                <div className="lg:col-span-4 flex lg:justify-end items-center h-full">
                  <span className="text-[48px] md:text-[64px] font-mori font-bold tracking-tight text-text-primary leading-none lg:text-right select-none">
                    {exp.years}
                  </span>
                </div>
              </Container>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <Container>
          <div className="text-center py-24 font-mori">
            <p className="text-text-secondary text-body">
              No experiences found.
            </p>
          </div>
        </Container>
      )}
    </section>
  );
}

