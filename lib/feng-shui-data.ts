// QiSpace — Feng Shui Guidance Data
// Sample data for the prototype. In a real app this would come from AI analysis.

export type ActionType = "move" | "remove" | "replace" | "include";
export type RoomType = "living" | "bedroom" | "kitchen" | "office" | "other";
export type Intention = "calm" | "focus" | "abundance" | "connection";

export interface GuidanceStep {
  id: string;
  action: ActionType;
  title: string;
  description: string;
  why: string;
  element: string; // Five-element reference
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

export interface DailyTip {
  id: string;
  title: string;
  body: string;
  element: string;
  icon: string;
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

export const SAMPLE_GUIDANCE: GuidanceStep[] = [
  {
    id: "g1",
    action: "move",
    title: "Reposition your sofa",
    description: "Move the sofa so you can see the room entrance without being directly in line with the door. This is the commanding position — it creates a sense of security and control.",
    why: "The commanding position is one of the most important principles in Feng Shui. When you can see the door from your seat, your nervous system relaxes and Chi flows more freely through the space.",
    element: "Earth",
    priority: "high",
  },
  {
    id: "g2",
    action: "remove",
    title: "Clear the path between the door and window",
    description: "Remove any furniture, objects, or clutter that blocks the direct path between your main entrance and the largest window. This is your room's primary Chi channel.",
    why: "Chi enters through doors and circulates through windows. Blocking this path causes energy to stagnate, which can manifest as fatigue, tension, or a feeling of being stuck.",
    element: "Water",
    priority: "high",
  },
  {
    id: "g3",
    action: "include",
    title: "Add a living plant in the east corner",
    description: "Place a healthy green plant — such as a pothos, peace lily, or bamboo — in the eastern corner of the room. Choose a rounded-leaf variety over sharp or spiky plants.",
    why: "The east sector governs health and new beginnings in the Bagua map. Wood element energy here supports growth, vitality, and fresh starts. Rounded leaves encourage gentle, flowing Chi.",
    element: "Wood",
    priority: "medium",
  },
  {
    id: "g4",
    action: "replace",
    title: "Swap sharp-cornered furniture",
    description: "Replace any coffee table or shelf with sharp 90-degree corners with a rounded or oval alternative. If replacement isn't possible, soften corners with a plant, cloth, or decorative object.",
    why: "Sharp corners create 'poison arrows' — concentrated, fast-moving Chi that can cause discomfort and tension for anyone sitting near them. Rounded shapes encourage smooth, nurturing energy flow.",
    element: "Metal",
    priority: "medium",
  },
  {
    id: "g5",
    action: "include",
    title: "Introduce a warm light source",
    description: "Add a warm-toned lamp (2700–3000K) in a dim corner of the room. Avoid overhead fluorescent lighting as the primary source. Candles or salt lamps also work well.",
    why: "Light activates Chi. Dark corners allow energy to stagnate. Warm light represents the Fire element and brings warmth, joy, and social energy into the space.",
    element: "Fire",
    priority: "medium",
  },
  {
    id: "g6",
    action: "remove",
    title: "Declutter surfaces and shelves",
    description: "Remove at least 30% of the objects currently displayed on shelves, mantels, and side tables. Keep only items that carry positive meaning or genuine beauty for you.",
    why: "Clutter is one of the most significant energy blockers in any space. Each unnecessary object holds stagnant energy and creates visual noise that tires the mind and disrupts Chi flow.",
    element: "Earth",
    priority: "high",
  },
];

export const DAILY_TIPS: DailyTip[] = [
  {
    id: "t1",
    title: "Start with one calm corner",
    body: "You don't need to transform your whole space today. Choose one corner, clear it completely, and place a single meaningful object there. This small act shifts the energy of the entire room.",
    element: "Earth",
    icon: "🌿",
  },
  {
    id: "t2",
    title: "Let light lead the way",
    body: "Open your curtains or blinds fully for at least one hour today. Natural light is the most powerful activator of Chi. Even on cloudy days, natural light carries a different quality than artificial sources.",
    element: "Fire",
    icon: "☀️",
  },
  {
    id: "t3",
    title: "The commanding position",
    body: "Wherever you spend the most time — your desk, sofa, or bed — ensure you can see the door from that position without being directly in front of it. This single adjustment can reduce background stress significantly.",
    element: "Earth",
    icon: "🧭",
  },
  {
    id: "t4",
    title: "Sound as a clearing tool",
    body: "Clap your hands firmly in the corners of a room you want to refresh. Sound breaks up stagnant energy. You can also use a singing bowl, wind chimes, or simply open a window to let in natural sound.",
    element: "Metal",
    icon: "🔔",
  },
  {
    id: "t5",
    title: "The five elements in balance",
    body: "Scan your room for the five elements: Wood (plants, wood furniture), Fire (candles, warm light), Earth (ceramics, stones), Metal (metallic objects), Water (mirrors, dark blue accents). A balanced room has at least one of each.",
    element: "All",
    icon: "⚖️",
  },
];

export const SAMPLE_ROOMS: Room[] = [
  {
    id: "r1",
    name: "Living Room",
    type: "living",
    intention: "connection",
    chiScore: 62,
    scannedAt: "2 days ago",
    guidance: SAMPLE_GUIDANCE,
  },
  {
    id: "r2",
    name: "Home Office",
    type: "office",
    intention: "focus",
    chiScore: 45,
    scannedAt: "1 week ago",
    guidance: SAMPLE_GUIDANCE.slice(0, 3),
  },
];
