import { describe, expect, it } from "vitest";
import { buildMailtoUrl } from "@/lib/api";
import { site } from "@/data/site";

describe("buildMailtoUrl", () => {
  it("rejects malformed contact details", () => {
    expect(() =>
      buildMailtoUrl({ name: "", email: "not-an-email", message: "", website: "" }),
    ).toThrow();
  });

  it("builds a mailto link addressed to the site owner with the message in the body", () => {
    const url = buildMailtoUrl({
      name: "Asha",
      email: "asha@example.com",
      message: "I would like to talk about the internship.",
      website: "",
    });

    expect(url).not.toBeNull();
    expect(url!.startsWith(`mailto:${site.email}?`)).toBe(true);
    const params = new URLSearchParams(url!.split("?")[1]);
    expect(params.get("subject")).toBe("Portfolio message from Asha");
    expect(params.get("body")).toContain("I would like to talk about the internship.");
    expect(params.get("body")).toContain("asha@example.com");
  });

  it("returns nothing when the honeypot field is filled in", () => {
    expect(
      buildMailtoUrl({
        name: "Bot",
        email: "bot@example.com",
        message: "Buy now",
        website: "spam.example",
      }),
    ).toBeNull();
  });
});
