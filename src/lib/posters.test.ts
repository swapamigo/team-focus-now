import { describe, expect, it } from "vitest";
import { posterCode, posterStats } from "./posters";

describe("posters", () => {
  it("normalises codes and rejects unknown ones", () => {
    expect(posterCode("NJ1")).toBe("nj1");
    expect(posterCode("toString")).toBe("unbekannt");
    expect(posterCode(undefined)).toBe("unbekannt");
  });
  it("counts unique sessions and ranks by conversion", () => {
    const ev = (link_id: string, session_id: string) => ({ link_id, session_id });
    const rows = posterStats([
      ev("poster:nj1:scan", "a"), ev("poster:nj1:scan", "a"), ev("poster:nj1:scan", "b"), ev("poster:nj1:submit", "a"),
      ev("poster:b1:scan", "c"), ev("poster:b1:submit", "c"),
    ]);
    expect(rows[0]).toMatchObject({ code: "b1", scans: 1, submits: 1, rate: 1 });
    expect(rows[1]).toMatchObject({ code: "nj1", scans: 2, submits: 1, rate: 0.5 });
    expect(rows).toHaveLength(10);
  });
});
