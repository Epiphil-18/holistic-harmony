import { describe, it, expect } from "vitest";
import {
  SAMPLE_ROOMS,
  ROOM_TYPES,
  INTENTIONS,
  ACTION_COLORS,
  ACTION_LABELS,
  type ActionType,
} from "../lib/feng-shui-data";

describe("Feng Shui Data", () => {
  it("should have valid sample rooms structure", () => {
    // Sample rooms can be empty or contain real data
    expect(Array.isArray(SAMPLE_ROOMS)).toBe(true);
    
    // If rooms exist, they should have valid structure
    for (const room of SAMPLE_ROOMS) {
      expect(room.id).toBeTruthy();
      expect(room.name).toBeTruthy();
      expect(room.type).toMatch(/^(living|bedroom|kitchen|office|other)$/);
      expect(room.intention).toMatch(/^(calm|focus|abundance|connection)$/);
      expect(room.chiScore).toBeGreaterThanOrEqual(0);
      expect(room.chiScore).toBeLessThanOrEqual(100);
      expect(Array.isArray(room.guidance)).toBe(true);
    }
  });

  it("should have all 5 room types", () => {
    expect(ROOM_TYPES.length).toBe(5);
    expect(ROOM_TYPES.map(r => r.id)).toEqual(["living", "bedroom", "kitchen", "office", "other"]);
  });

  it("should have all 4 intentions", () => {
    expect(INTENTIONS.length).toBe(4);
    expect(INTENTIONS.map(i => i.id)).toEqual(["calm", "focus", "abundance", "connection"]);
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

  it("each action type should have a valid color", () => {
    const actionTypes: ActionType[] = ["move", "remove", "replace", "include"];
    for (const action of actionTypes) {
      const color = ACTION_COLORS[action];
      expect(color).toMatch(/^#[0-9A-F]{6}$/i);
    }
  });
});
