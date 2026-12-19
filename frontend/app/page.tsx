import Navbar from "./components/layouts/Navbar";
import Hero from "./pages/homepage/Hero";
import Portfolio from "./pages/homepage/Portfolio";
import Footer from "./components/layouts/Footer";
import { client } from "@/lib/sanity";
import { projectsQuery } from "@/lib/queries/projects";

export const revalidate = 0;

export default async function Home() {
  const projects = await client.fetch(projectsQuery);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Portfolio projects={projects} />
      </main>
      <Footer />
    </>
  );
}

