import { describe, expect, it } from "vitest";
import { isReservedUsername } from "@/lib/reserved-usernames";

describe("isReservedUsername", () => {
  it.each([
    "admin",
    "dashboard",
    "api",
    "auth",
    "login",
    "register",
    "settings",
    "themes",
    "preview",
    "support",
    "pricing",
  ])("reserves: %s", (username) => {
    expect(isReservedUsername(username)).toBe(true);
  });

  it.each(["ADMIN", "Admin", "Dashboard", "LOGIN"])(
    "case-insensitive reserve: %s",
    (username) => {
      expect(isReservedUsername(username)).toBe(true);
    },
  );

  it("does not reserve the founder username", () => {
    expect(isReservedUsername("khonsugod")).toBe(false);
  });

  it("does not reserve unknown usernames", () => {
    expect(isReservedUsername("random-user")).toBe(false);
    expect(isReservedUsername("trivent")).toBe(false);
  });

  it("does not reserve empty string", () => {
    expect(isReservedUsername("")).toBe(false);
  });

  it("does not reserve partial matches", () => {
    expect(isReservedUsername("administrator")).toBe(false);
    expect(isReservedUsername("loginpage")).toBe(false);
  });
});
