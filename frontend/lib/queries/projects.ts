import { defineQuery } from "next-sanity";

export const projectsQuery = defineQuery(`
  *[_type == "project"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    description,
    thumbnail,
    coverType,
    "videoUrl": coalesce(coverVideo.asset->url, videoUrl),
    techStack,
    github,
    demo,
    featured,
    category,
    year
  }
`);

export const projectBySlugQuery = defineQuery(`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    thumbnail,
    coverType,
    "videoUrl": coalesce(coverVideo.asset->url, videoUrl),
    techStack,
    github,
    demo,
    gallery,
    problem {
      title,
      description,
      descriptionLeft,
      descriptionRight
    },
    goals {
      title,
      description,
      descriptionLeft,
      descriptionRight,
      images[] {
        ...,
        caption
      }
    },
    featured,
    category,
    year
  }
`);
