// QiSpace — Feng Shui Data Types & Constants
// Only real, AI-generated data is displayed. No fake knowledge or placeholder recommendations.

export type ActionType = "move" | "remove" | "replace" | "include";
export type RoomType = "living" | "bedroom" | "kitchen" | "office" | "other";
export type Intention = "calm" | "focus" | "abundance" | "connection";

export interface GuidanceStep {
  id: string;
  action: ActionType;
  title: string;
  description: string;
  why: string;
  element: string;
  priority: "high" | "medium" | "low";
}

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  intention: Intention;
  chiScore: number;
  scannedAt: string;
  guidance: GuidanceStep[];
}

export const ACTION_COLORS: Record<ActionType, string> = {
  move: "#4A7FA5",    // calm blue
  remove: "#B05A4A",  // warm red
  replace: "#D8A94F", // soft gold
  include: "#4A8C6F", // sage green
};

export const ACTION_LABELS: Record<ActionType, string> = {
  move: "Move",
  remove: "Remove",
  replace: "Replace",
  include: "Include",
};

export const ACTION_ICONS: Record<ActionType, string> = {
  move: "arrow.2.squarepath",
  remove: "trash.fill",
  replace: "arrow.2.squarepath",
  include: "plus.circle.fill",
};

export const ROOM_TYPES: { id: RoomType; label: string; icon: string }[] = [
  { id: "living", label: "Living Room", icon: "🛋️" },
  { id: "bedroom", label: "Bedroom", icon: "🛏️" },
  { id: "kitchen", label: "Kitchen", icon: "🍃" },
  { id: "office", label: "Office", icon: "💼" },
  { id: "other", label: "Other Space", icon: "🏠" },
];

export const INTENTIONS: { id: Intention; label: string; description: string; icon: string }[] = [
  { id: "calm", label: "Calm & Rest", description: "Restore peace and ease tension", icon: "🌙" },
  { id: "focus", label: "Focus & Clarity", description: "Sharpen concentration and purpose", icon: "☀️" },
  { id: "abundance", label: "Abundance", description: "Invite prosperity and growth", icon: "🌿" },
  { id: "connection", label: "Connection", description: "Strengthen relationships and warmth", icon: "❤️" },
];

// Empty sample rooms structure — no fake guidance data
export const SAMPLE_ROOMS: Room[] = [];
