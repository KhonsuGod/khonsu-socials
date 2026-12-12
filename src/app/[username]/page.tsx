import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { founderProfile } from "@/data/seed/founder";
import { isReservedUsername } from "@/lib/reserved-usernames";

export async function generateStaticParams() {
  return [{ username: founderProfile.username }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  if (username.toLowerCase() !== founderProfile.username) return {};
  return {
    title: founderProfile.displayName,
    description: `Links, projects, and socials for ${founderProfile.displayName}.`,
  };
}

export default async function CreatorPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const normalized = username.toLowerCase();
  if (isReservedUsername(normalized) || normalized !== founderProfile.username) {
    notFound();
  }

  const visibleLinks = founderProfile.links.filter(
    (link) => link.visibility === "visible",
  );

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-14 px-6 py-16 sm:py-24">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-5xl leading-tight sm:text-6xl">
          {founderProfile.displayName}
        </h1>
        {founderProfile.location ? (
          <p className="text-sm text-ash">{founderProfile.location}</p>
        ) : null}
      </header>

      {founderProfile.projects.length > 0 ? (
        <section aria-labelledby="projects-heading" className="flex flex-col gap-6">
          <h2 id="projects-heading" className="text-sm text-ash">
            Projects
          </h2>
          <ul className="flex flex-col gap-10">
            {founderProfile.projects.map((project, index) => (
              <li key={project.slug} className="flex flex-col gap-3">
                <Image
                  src={project.cover}
                  alt={`${project.title} cover artwork`}
                  width={project.coverWidth}
                  height={project.coverHeight}
                  sizes="(min-width: 672px) 624px, 100vw"
                  priority={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  className="h-auto w-full border border-graphite object-cover"
                />
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-2xl">{project.title}</h3>
                    <p className="text-xs text-ash">{project.category}</p>
                  </div>
                  {project.description ? (
                    <p className="text-sm leading-relaxed text-paper/90">
                      {project.description}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lunar underline-offset-4 transition-opacity hover:opacity-80 hover:underline motion-reduce:transition-none"
                    >
                      Repository
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lunar underline-offset-4 transition-opacity hover:opacity-80 hover:underline motion-reduce:transition-none"
                      >
                        Live
                      </a>
                    ) : null}
                    <span className="text-ash">{project.stack.join(" · ")}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {visibleLinks.length > 0 ? (
        <nav aria-label="Social links" className="flex flex-col gap-3">
          {visibleLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-graphite bg-graphite/40 px-4 py-3 text-center text-sm tracking-wide transition-opacity hover:opacity-80 motion-reduce:transition-none"
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}

      {founderProfile.biography ? (
        <p className="text-base leading-relaxed text-paper/90">
          {founderProfile.biography}
        </p>
      ) : null}

      <footer className="mt-auto border-t border-graphite pt-6 text-center text-xs text-ash">
        © {new Date().getFullYear()} {founderProfile.displayName}
      </footer>
    </main>
  );
}
