import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollReveal } from "@/components/scroll-reveal";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
} from "@/components/social-icons";
import { founderProfile } from "@/data/seed/founder";
import { isReservedUsername } from "@/lib/reserved-usernames";

const socialIcons: Record<string, (props: { className?: string }) => React.ReactNode> = {
  GitHub: GitHubIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
  LinkedIn: LinkedInIcon,
};

export async function generateStaticParams() {
  return [{ username: founderProfile.username }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  if (isReservedUsername(username) || username !== founderProfile.username) {
    notFound();
  }
  return {
    title: founderProfile.displayName,
    description: founderProfile.biography,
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
    <main className="mx-auto w-full max-w-xl px-6 pb-16 pt-20 sm:py-24">
      {/* Hero */}
      <header className="flex flex-col items-center gap-5 text-center">
        <span className="avatar-float relative inline-flex rounded-full ring-1 ring-graphite ring-offset-4 ring-offset-ink">
          <Image
            src="/avatar.webp"
            alt={`Foto ${founderProfile.displayName}`}
            width={128}
            height={128}
            priority
            className="h-32 w-32 rounded-full object-cover"
          />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">
            {founderProfile.displayName}
          </h1>
          {founderProfile.biography ? (
            <p className="text-base leading-relaxed text-paper/80">
              {founderProfile.biography}
            </p>
          ) : null}
        </div>
      </header>

      {/* Tombol sosial */}
      <nav aria-label="Tautan sosial" className="mt-10 flex flex-col gap-3">
        {visibleLinks.map((link, i) => {
          const Icon = socialIcons[link.label];
          return (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ animationDelay: `${120 + i * 70}ms` }}
              className="link-in group flex min-h-12 items-center gap-3 border border-graphite bg-graphite/30 px-4 py-3 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-lunar hover:bg-graphite/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {Icon ? (
                <span className="text-ash transition-colors duration-200 group-hover:text-paper motion-reduce:transition-none">
                  <Icon className="h-5 w-5" />
                </span>
              ) : null}
              <span className="text-sm tracking-wide">{link.label}</span>
            </a>
          );
        })}
      </nav>

      {/* the stash — dokumen berserakan, sama seperti galeri */}
      {founderProfile.projects.length > 0 ? (
        <ScrollReveal>
          <section aria-labelledby="stash-heading" className="mt-24">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="stash-heading" className="font-display text-3xl">
                the stash
              </h2>
              <Link
                href="/galeri"
                className="text-sm text-ash underline-offset-4 transition-opacity hover:opacity-80 hover:underline motion-reduce:transition-none"
              >
                all photos
              </Link>
            </div>

            <div className="desk desk--works mt-10">
              {founderProfile.projects.map((project, i) => (
                <ScrollReveal key={project.slug} delay={(i % 3) * 80}>
                  <article className="desk-item print print--doc">
                    <Image
                      src={project.cover}
                      alt={`${project.title} — ${project.category}`}
                      width={project.coverWidth}
                      height={project.coverHeight}
                      sizes="(min-width: 640px) 288px, 100vw"
                      loading="lazy"
                      className="h-auto w-full"
                    />
                    <div className="pt-3 text-ink">
                      <h3 className="font-display text-lg leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-ink/55">{project.category}</p>
                      {project.description ? (
                        <p className="mt-1 text-xs leading-relaxed text-ink/75">
                          {project.description}
                        </p>
                      ) : null}
                      <div className="mt-2 flex gap-3 text-xs">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 decoration-ink/30 transition-opacity hover:opacity-70 motion-reduce:transition-none"
                        >
                          repo
                        </a>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2 decoration-ink/30 transition-opacity hover:opacity-70 motion-reduce:transition-none"
                          >
                            live
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </ScrollReveal>
      ) : null}

      <footer className="mt-24 flex flex-col items-center gap-2 border-t border-graphite pt-6 text-center">
        <p className="text-xs text-ash">
          © {new Date().getFullYear()} {founderProfile.displayName}
        </p>
      </footer>
    </main>
  );
}
