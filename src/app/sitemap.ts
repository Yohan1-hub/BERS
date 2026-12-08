import type { MetadataRoute } from "next";
import catalog from "@/data/courses/catalog.json";

export const dynamic = "force-static";

const baseUrl = "https://bersinstitute.org";
const courses = catalog as any[];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/services",
    "/training",
    "/courses",
    "/resources",
    "/rbt/",
    "/gallery",
    "/portfolio",
    "/blog",
    "/contact",
    "/donations",
  ];

  const now = new Date();

  const pages: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const coursePages: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const quizPages: MetadataRoute.Sitemap = courses.flatMap((course) =>
    course.modules
      .filter((module: any) => (module.quiz || []).length > 0)
      .map((module: any) => ({
        url: `${baseUrl}/courses/${course.id}/quiz/${module.id}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.4,
      })),
  );

  return [...pages, ...coursePages, ...quizPages];
}
