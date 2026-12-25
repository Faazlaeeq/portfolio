import { Project } from "../../../../types/Project";
import { Metadata } from "next";
import { ProjectSkeleton } from "./projectSkeleton";
import { getProjects } from "../../../../sanity/sanity-utils";
import { toast } from "react-toastify";
import ProjectsView from "./ProjectsView";


export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore my portfolio of projects, ranging from web development and programming to personal growth and industry trends. Stay informed and inspired with my latest work.",
  openGraph: {
    description:
      "Explore my portfolio of projects, ranging from web development and programming to personal growth and industry trends. Stay informed and inspired with my latest work.",
  },
};

export const revalidate = 3600;

export default async function Projects() {
  const projects: Project[] = await getProjects();

  if (!projects)
    toast.error("Error fetching projects, please try again later!");

  return (
    <section>
      {!projects?.length ? (
        <div className="container mx-auto grid gap-40 px-5 pt-20 lg:px-20 xl:gap-20">
          <ProjectSkeleton />
        </div>
      ) : (
        <ProjectsView projects={projects} />
      )}
    </section>
  );
}
