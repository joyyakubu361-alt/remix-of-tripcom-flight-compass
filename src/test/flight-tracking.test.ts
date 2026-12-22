import { describe, expect, it } from "vitest";

import { isValidDemoTrackingNumber, lookupDemoFlight } from "@/lib/flight-tracking";

describe("demo flight tracking number", () => {
  it("accepts the supplied tracking number", () => {
    expect(isValidDemoTrackingNumber("H72389859327")).toBe(true);
  });

  it("does not accept another number", () => {
    expect(isValidDemoTrackingNumber("wrong-number")).toBe(false);
  });

  it.each([
    ["GH4370868457", "Donna Langley", "$2,430", "PHX"],
    ["fh3948598014", "Linda Anderson", "$2,430", "PHX"],
    ["QJ4260158457", "Sophie Jane", "$4,295", "TPA"],
  ])("opens only the matching ticket for %s", (number, traveler, fare, destination) => {
    const ticket = lookupDemoFlight(number);
    expect(ticket?.traveler).toBe(traveler);
    expect(ticket?.fare).toBe(fare);
    expect(ticket?.legs.at(-1)?.arrivalCode).toBe(destination);
    expect(isValidDemoTrackingNumber(number)).toBe(true);
  });

  it.each(["", "GH437086845", "GH4370868457extra", "QJ4260158458", "constructor", "__proto__"])("rejects nonmatching input %s", (number) => {
    expect(lookupDemoFlight(number)).toBeUndefined();
    expect(isValidDemoTrackingNumber(number)).toBe(false);
  });

  it("accepts case differences and surrounding whitespace, not partial matches", () => {
    expect(lookupDemoFlight(" gh4370868457 ")?.traveler).toBe("Donna Langley");
    expect(lookupDemoFlight("GH437 0868457")).toBeUndefined();
  });

  it("keeps Sophie’s three flights and both layovers in order", () => {
    const ticket = lookupDemoFlight("QJ4260158457");
    expect(ticket?.legs.map((leg) => leg.flight)).toEqual(["QR 1019", "QR 725", "AA 1302"]);
    expect(ticket?.legs.map((leg) => leg.layoverAfter).filter(Boolean)).toEqual([
      "8 hrs 40 min layover · Doha (DOH)", "4 hrs 50 min layover · Chicago (ORD)",
    ]);
    expect(ticket?.legs.at(-1)?.arrivalTime).toBe("23:15 +1");
  });

  it.each(["GH4370868457", "fh3948598014"])("preserves supplied Business Class details for %s without inventing an airline", (number) => {
    const ticket = lookupDemoFlight(number);
    expect(ticket?.date).toBe("Dec. 25, 2026");
    expect(ticket?.cabin).toBe("Business Class");
    expect(ticket?.legs[0]?.departureTime).toBe("09:40");
    expect(ticket?.legs[0]?.arrivalTime).toBe("22:15");
    expect(ticket?.legs[0]?.airline).toBeUndefined();
  });
});