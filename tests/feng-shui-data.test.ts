import { describe, it, expect } from "vitest";
import {
  SAMPLE_GUIDANCE,
  SAMPLE_ROOMS,
  DAILY_TIPS,
  ROOM_TYPES,
  INTENTIONS,
  ACTION_COLORS,
  ACTION_LABELS,
} from "../lib/feng-shui-data";

describe("Feng Shui Data", () => {
  it("should have at least 5 guidance steps", () => {
    expect(SAMPLE_GUIDANCE.length).toBeGreaterThanOrEqual(5);
  });

  it("each guidance step should have required fields", () => {
    for (const step of SAMPLE_GUIDANCE) {
      expect(step.id).toBeTruthy();
      expect(step.action).toMatch(/^(move|remove|replace|include)$/);
      expect(step.title).toBeTruthy();
      expect(step.description).toBeTruthy();
      expect(step.why).toBeTruthy();
      expect(step.element).toBeTruthy();
      expect(step.priority).toMatch(/^(high|medium|low)$/);
    }
  });

  it("should have at least 2 sample rooms", () => {
    expect(SAMPLE_ROOMS.length).toBeGreaterThanOrEqual(2);
  });

  it("each room should have a valid chi score between 0 and 100", () => {
    for (const room of SAMPLE_ROOMS) {
      expect(room.chiScore).toBeGreaterThanOrEqual(0);
      expect(room.chiScore).toBeLessThanOrEqual(100);
    }
  });

  it("should have 5 daily tips", () => {
    expect(DAILY_TIPS.length).toBeGreaterThanOrEqual(5);
  });

  it("should have all 5 room types", () => {
    expect(ROOM_TYPES.length).toBe(5);
  });

  it("should have all 4 intentions", () => {
    expect(INTENTIONS.length).toBe(4);
  });

  it("ACTION_COLORS should cover all action types", () => {
    expect(ACTION_COLORS.move).toBeTruthy();
    expect(ACTION_COLORS.remove).toBeTruthy();
    expect(ACTION_COLORS.include).toBeTruthy();
    expect(ACTION_COLORS.replace).toBeTruthy();
  });

  it("ACTION_LABELS should cover all action types", () => {
    expect(ACTION_LABELS.move).toBe("Move");
    expect(ACTION_LABELS.remove).toBe("Remove");
    expect(ACTION_LABELS.include).toBe("Include");
    expect(ACTION_LABELS.replace).toBe("Replace");
  });
});
