import { describe, expect, it } from "vitest";
import {
  profileSchema,
  projectSchema,
  socialLinkSchema,
} from "@/lib/schemas";

describe("socialLinkSchema", () => {
  const valid = {
    label: "GitHub",
    href: "https://github.com/KhonsuGod",
  };

  it("accepts a valid link", () => {
    expect(socialLinkSchema.safeParse(valid).success).toBe(true);
  });

  it("defaults visibility to visible", () => {
    const parsed = socialLinkSchema.parse(valid);
    expect(parsed.visibility).toBe("visible");
  });

  it("rejects empty label", () => {
    expect(
      socialLinkSchema.safeParse({ ...valid, label: "" }).success,
    ).toBe(false);
  });

  it("rejects label over 60 chars", () => {
    expect(
      socialLinkSchema.safeParse({ ...valid, label: "x".repeat(61) }).success,
    ).toBe(false);
  });

  it("rejects non-URL href", () => {
    expect(
      socialLinkSchema.safeParse({ ...valid, href: "not-a-url" }).success,
    ).toBe(false);
  });

  it("rejects http:// href? — no: http is a valid URL, accepts it", () => {
    expect(
      socialLinkSchema.safeParse({ ...valid, href: "http://example.com" })
        .success,
    ).toBe(true);
  });

  it("rejects unknown visibility value", () => {
    expect(
      socialLinkSchema.safeParse({ ...valid, visibility: "secret" }).success,
    ).toBe(false);
  });
});

describe("projectSchema", () => {
  const valid = {
    slug: "trivent-website",
    title: "TRIVENT Business Solutions",
    category: "Web App",
    stack: ["TypeScript"],
    cover: "/projects/trivent-portfolio-cover.webp",
    coverWidth: 1920,
    coverHeight: 1080,
    repoUrl: "https://github.com/KhonsuGod/trivent-website",
  };

  it("accepts a valid project", () => {
    expect(projectSchema.safeParse(valid).success).toBe(true);
  });

  it("defaults description to empty string", () => {
    expect(projectSchema.parse(valid).description).toBe("");
  });

  it("defaults status to published", () => {
    expect(projectSchema.parse(valid).status).toBe("published");
  });

  it("liveUrl optional — absent stays absent", () => {
    const parsed = projectSchema.parse(valid);
    expect(parsed.liveUrl).toBeUndefined();
  });

  it.each([
    ["uppercase slug", { ...valid, slug: "Trivent" }],
    ["slug with spaces", { ...valid, slug: "trivent website" }],
    ["empty slug", { ...valid, slug: "" }],
  ])("rejects %s", (_name, bad) => {
    expect(projectSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects cover outside /projects/*.webp", () => {
    expect(
      projectSchema.safeParse({ ...valid, cover: "/img/cover.png" }).success,
    ).toBe(false);
  });

  it("rejects non-integer coverWidth", () => {
    expect(
      projectSchema.safeParse({ ...valid, coverWidth: 192.5 }).success,
    ).toBe(false);
  });

  it("rejects zero coverHeight", () => {
    expect(
      projectSchema.safeParse({ ...valid, coverHeight: 0 }).success,
    ).toBe(false);
  });

  it("rejects stack over 8 items", () => {
    expect(
      projectSchema
        .safeParse({ ...valid, stack: Array.from({ length: 9 }, () => "TS") })
        .success,
    ).toBe(false);
  });

  it("rejects stack item over 30 chars", () => {
    expect(
      projectSchema
        .safeParse({ ...valid, stack: ["x".repeat(31)] })
        .success,
    ).toBe(false);
  });

  it("rejects title over 80 chars", () => {
    expect(
      projectSchema.safeParse({ ...valid, title: "x".repeat(81) }).success,
    ).toBe(false);
  });
});

describe("profileSchema", () => {
  const valid = {
    username: "khonsugod",
    displayName: "KhonsuGod",
  };

  it("accepts minimal profile; links/projects default to empty arrays", () => {
    const parsed = profileSchema.parse(valid);
    expect(parsed.links).toEqual([]);
    expect(parsed.projects).toEqual([]);
    expect(parsed.biography).toBe("");
    expect(parsed.location).toBe("");
  });

  it.each([
    ["uppercase", "KHONSUGOD"],
    ["mixed case", "KhonsuGod"],
  ])("rejects non-lowercase username: %s", (_name, username) => {
    // lowercase-only by design: route is /[username] and reads .toLowerCase();
    // reserving + normalising happens upstream of the schema
    expect(profileSchema.safeParse({ ...valid, username }).success).toBe(false);
  });

  it.each([
    ["with hyphen", "khonsu-god"],
    ["with digits", "khonsu01"],
  ])("accepts username: %s", (_name, username) => {
    expect(profileSchema.safeParse({ ...valid, username }).success).toBe(true);
  });

  it.each([
    ["underscore", "khonsu_god"],
    ["spaces", "khonsu god"],
    ["empty", ""],
    ["over 32 chars", "x".repeat(33)],
    ["leading slash", "/khonsugod"],
  ])("rejects username: %s", (_name, username) => {
    expect(profileSchema.safeParse({ ...valid, username }).success).toBe(false);
  });

  it("rejects displayName over 60 chars", () => {
    expect(
      profileSchema.safeParse({ ...valid, displayName: "x".repeat(61) })
        .success,
    ).toBe(false);
  });

  it("rejects biography over 280 chars", () => {
    expect(
      profileSchema.safeParse({ ...valid, biography: "x".repeat(281) })
        .success,
    ).toBe(false);
  });

  it("rejects more than 20 links", () => {
    const links = Array.from({ length: 21 }, (_, i) => ({
      label: `Link ${i}`,
      href: `https://example.com/${i}`,
    }));
    expect(profileSchema.safeParse({ ...valid, links }).success).toBe(false);
  });

  it("rejects more than 24 projects", () => {
    const projects = Array.from({ length: 25 }, (_, i) => ({
      slug: `proj-${i}`,
      title: `Project ${i}`,
      category: "Web App",
      stack: [],
      cover: `/projects/proj-${i}.webp`,
      coverWidth: 100,
      coverHeight: 100,
      repoUrl: `https://github.com/KhonsuGod/proj-${i}`,
    }));
    expect(profileSchema.safeParse({ ...valid, projects }).success).toBe(false);
  });

  it("strips unknown keys (zod default behaviour)", () => {
    const parsed = profileSchema.parse({ ...valid, rogue: "field" });
    expect("rogue" in parsed).toBe(false);
  });
});
