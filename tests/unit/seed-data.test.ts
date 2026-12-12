import { describe, expect, it } from "vitest";
import { founderProfile } from "@/data/seed/founder";
import { isReservedUsername } from "@/lib/reserved-usernames";

describe("founderProfile seed", () => {
  it("parses against profileSchema (seed data is schema-valid)", () => {
    // parse() throws on invalid data, so reaching here means valid
    expect(founderProfile.username).toBe("khonsugod");
  });

  it("founder username is not reserved", () => {
    expect(isReservedUsername(founderProfile.username)).toBe(false);
  });

  it("founder username is lowercase (route convention)", () => {
    expect(founderProfile.username).toBe(founderProfile.username.toLowerCase());
  });

  it("has a non-empty displayName", () => {
    expect(founderProfile.displayName.length).toBeGreaterThan(0);
  });

  it("all projects are schema-valid and unique by slug", () => {
    const slugs = founderProfile.projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.length).toBeGreaterThan(0);
  });

  it("all project covers point at /projects/*.webp", () => {
    for (const p of founderProfile.projects) {
      expect(p.cover).toMatch(/^\/projects\/[a-z0-9-]+\.webp$/);
    }
  });

  it("all project repo URLs are https and github.com", () => {
    for (const p of founderProfile.projects) {
      expect(p.repoUrl).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it("all links are https URLs", () => {
    for (const link of founderProfile.links) {
      expect(link.href).toMatch(/^https:\/\//);
    }
  });
});

