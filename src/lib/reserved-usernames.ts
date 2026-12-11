const RESERVED = new Set([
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
]);

export function isReservedUsername(username: string): boolean {
  return RESERVED.has(username.toLowerCase());
}
