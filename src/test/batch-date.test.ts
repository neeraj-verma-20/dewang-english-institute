import { describe, expect, it } from "vitest";
import { formatBatchDateShort, nextBatchMonday } from "@/lib/batch-date";

describe("weekly batch announcement", () => {
  it("shows the advertised date as 14/12/2026 in the heading", () => {
    expect(formatBatchDateShort(nextBatchMonday(new Date("2026-12-07T06:00:00Z")))).toBe("14/12/2026");
  });
  it("announces next Monday, December 7, from the request date", () => {
    expect(nextBatchMonday(new Date("2026-12-04T19:07:00Z")).toISOString()).toBe("2026-12-07T00:00:00.000Z");
  });
  it("advances to December 14 when December 7 begins in India", () => {
    expect(nextBatchMonday(new Date("2026-12-06T18:30:00Z")).toISOString()).toBe("2026-12-14T00:00:00.000Z");
  });
  it("keeps December 7 until the Indian Sunday ends", () => {
    expect(nextBatchMonday(new Date("2026-12-06T18:29:59Z")).toISOString()).toBe("2026-12-07T00:00:00.000Z");
  });
  it("advances across the year boundary", () => {
    expect(nextBatchMonday(new Date("2026-12-31T10:00:00Z")).toISOString()).toBe("2027-01-04T00:00:00.000Z");
  });
});