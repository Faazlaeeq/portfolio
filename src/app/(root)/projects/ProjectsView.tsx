"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, LayoutList } from "lucide-react";
import GradientTxt from "@/app/components/Reusables/GradientTxt";
import CustomNav from "@/app/components/Reusables/CustomNav";
import gradientBG from "../../../../public/gradient_bg.png";
import { Project } from "../../../../types/Project";

type View = "list" | "grid";
const STORAGE_KEY = "projects-view";

const taglineFor = (project: Project) =>
  project.slug === "jewelery-register"
    ? "Custom Gold Refining Lab Software"
    : project.tagline;

function Cover({
  project,
  className,
  width,
  height,
}: {
  project: Project;
  className: string;
  width: number;
  height: number;
}) {
  const img = project.images?.[0];
  return (
    <Image
      src={img?.url ?? gradientBG}
      alt={img?.alt ?? project.title}
      width={width}
      height={height}
      priority
      className={className}
    />
  );
}

function TechLogos({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap justify-end gap-4">
      {project.techStack?.map((tech) =>
        tech.logoUrl ? (
          <Image
            key={tech._id}
            src={tech.logoUrl}
            alt={tech.technology}
            title={tech.technology}
            className="h-4 w-auto"
            width={32}
            height={32}
          />
        ) : null,
      )}
    </div>
  );
}

function ListItem({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <div className="group relative flex max-w-[600px] cursor-pointer items-center justify-end xl:ml-40">
        <div className="overflow-hidden">
          <Cover
            project={project}
            width={400}
            height={560}
            className="w-full transition-transform duration-300 group-hover:scale-[1.1]"
          />
        </div>
        <div className="absolute -bottom-16 -right-2 w-[90%] bg-black px-6 py-6 md:-right-[150px] md:py-14 xl:-right-[400px] xl:bottom-20 xl:w-full">
          <div className="flex flex-wrap justify-between">
            <GradientTxt
              tagName="h6"
              txt={taglineFor(project)}
              className="text-[13px] font-bold tracking-[4px] md:text-sm xl:text-lg"
            />
            <TechLogos project={project} />
          </div>
          <h2 className="my-2 truncate text-xl font-bold leading-[150%] text-white md:my-8 md:text-[50px] xl:text-[54px]">
            {project.title}
          </h2>
          <CustomNav
            txt="View Project"
            className="flex items-center gap-2 text-sm text-white md:text-lg"
          />
        </div>
      </div>
    </Link>
  );
}

function GridItem({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="h-full">
      <div className="group flex h-full cursor-pointer flex-col overflow-hidden border border-white/10 bg-black transition-colors duration-300 hover:border-white/30">
        <div className="aspect-video overflow-hidden">
          <Cover
            project={project}
            width={640}
            height={360}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <GradientTxt
              tagName="h6"
              txt={taglineFor(project)}
              className="text-[11px] font-bold tracking-[3px] md:text-xs"
            />
            <TechLogos project={project} />
          </div>
          <h2 className="truncate text-2xl font-bold leading-[150%] text-white">
            {project.title}
          </h2>
          {project.description && (
            <p className="line-clamp-2 text-sm text-white/60">
              {project.description}
            </p>
          )}
          <CustomNav
            txt="View Project"
            className="mt-auto flex items-center gap-2 pt-2 text-sm text-white"
          />
        </div>
      </div>
    </Link>
  );
}

export default function ProjectsView({ projects }: { projects: Project[] }) {
  const [view, setView] = useState<View>("grid");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "grid" || saved === "list") setView(saved);
  }, []);

  const choose = (v: View) => {
    setView(v);
    localStorage.setItem(STORAGE_KEY, v);
  };

  const options: { value: View; label: string; Icon: typeof LayoutList }[] = [
    { value: "list", label: "List view", Icon: LayoutList },
    { value: "grid", label: "Grid view", Icon: LayoutGrid },
  ];

  return (
    <div className="container mx-auto px-5 pt-20 lg:px-20">
      {/* In list view the card's text box rises above its image on xl screens, so leave extra room */}
      <div
        className={`flex justify-end ${view === "list" ? "mb-12 xl:mb-32" : "mb-12"}`}
      >
        <div
          role="radiogroup"
          aria-label="Project layout"
          className="inline-flex border border-white/20 p-1"
        >
          {options.map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={view === value}
              aria-label={label}
              title={label}
              onClick={() => choose(value)}
              className={`flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                view === value
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">
                {value === "list" ? "List" : "Grid"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {view === "list" ? (
        <div className="grid gap-40 xl:gap-20">
          {projects.map((project) => (
            <ListItem key={project._id} project={project} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <GridItem key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
