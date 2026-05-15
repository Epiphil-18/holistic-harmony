// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<SymbolViewProps["name"], ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  // Default template icons
  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  // QiSpace tab icons
  "camera.fill": "camera-alt",
  "leaf.fill": "eco",
  "person.fill": "person",
  "sparkles": "auto-awesome",
  // QiSpace UI icons
  "arrow.right": "arrow-forward",
  "arrow.left": "arrow-back",
  "checkmark.circle.fill": "check-circle",
  "xmark.circle.fill": "cancel",
  "info.circle": "info",
  "star.fill": "star",
  "heart.fill": "favorite",
  "trash.fill": "delete",
  "plus.circle.fill": "add-circle",
  "arrow.2.squarepath": "swap-horiz",
  "location.fill": "place",
  "wand.and.stars": "auto-fix-high",
  "chart.bar.fill": "bar-chart",
  "gearshape.fill": "settings",
  "bell.fill": "notifications",
  "moon.fill": "bedtime",
  "sun.max.fill": "wb-sunny",
  "wind": "air",
  "flame.fill": "local-fire-department",
  "drop.fill": "water-drop",
  "mountain.2.fill": "landscape",
  "bolt.fill": "bolt",
  "eye.fill": "visibility",
  "square.grid.2x2.fill": "grid-view",
  "play.fill": "play-arrow",
  "pause.fill": "pause",
  "forward.fill": "skip-next",
  "backward.fill": "skip-previous",
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
