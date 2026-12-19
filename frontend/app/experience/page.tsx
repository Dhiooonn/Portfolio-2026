import React from "react";
import Navbar from "@/app/components/layouts/Navbar";
import Footer from "@/app/components/layouts/Footer";
import ExperienceClient from "./ExperienceClient";
import { client } from "@/lib/sanity";
import { experiencesQuery } from "@/lib/queries/experience";

export const revalidate = 0;

export default async function ExperiencePage() {
  const experiences = await client.fetch(experiencesQuery);

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-32 pb-24 bg-bg-brand">
        <ExperienceClient experiences={experiences} />
      </main>
      <Footer />
    </>
  );
}

