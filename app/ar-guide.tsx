import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { ACTION_COLORS, ACTION_LABELS, type ActionType, type GuidanceStep } from "@/lib/feng-shui-data";

const { width, height } = Dimensions.get("window");

interface ARMarker {
  id: string;
  action: ActionType;
  label: string;
  x: number; // percentage
  y: number; // percentage
  step: GuidanceStep;
}

const AR_MARKERS: ARMarker[] = [
  { id: "m1", action: "move", label: "Sofa", x: 22, y: 38, step: { id: "1", action: "move", title: "Reposition Sofa", description: "Move sofa to face the door", rationale: "Improves flow" } },
  { id: "m2", action: "remove", label: "Lamp", x: 68, y: 52, step: { id: "2", action: "remove", title: "Remove Lamp", description: "Remove broken lamp", rationale: "Clears stagnant energy" } },
  { id: "m3", action: "include", label: "Plant", x: 45, y: 28, step: { id: "3", action: "include", title: "Add Plant", description: "Add green plant to corner", rationale: "Brings life energy" } },
  { id: "m4", action: "replace", label: "Mirror", x: 78, y: 35, step: { id: "4", action: "replace", title: "Replace Mirror", description: "Replace with larger mirror", rationale: "Expands space" } },
  { id: "m5", action: "include", label: "Light", x: 30, y: 62, step: { id: "5", action: "include", title: "Add Light", description: "Add ambient lighting", rationale: "Brightens energy" } },
];

export default function ARGuideScreen() {
  const colors = useColors();
  const router = useRouter();
  const { roomType, intention } = useLocalSearchParams<{ roomType: string; intention: string }>();
  const [selectedMarker, setSelectedMarker] = useState<ARMarker | null>(null);
  const [pulseAnim] = useState(new Animated.Value(1));
  const [scanComplete, setScanComplete] = useState(false);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    pulse.start();

    const timer = setTimeout(() => setScanComplete(true), 1500);
    return () => {
      pulse.stop();
      clearTimeout(timer);
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Simulated camera background */}
      <View style={[styles.cameraBackground, { backgroundColor: "#1C2419" }]}>
        {/* Simulated room lines */}
        <View style={styles.roomLines}>
          <View style={[styles.floorLine, { borderColor: "#BFD0C133" }]} />
          <View style={[styles.wallLineLeft, { borderColor: "#BFD0C122" }]} />
          <View style={[styles.wallLineRight, { borderColor: "#BFD0C122" }]} />
        </View>

        {/* Energy flow path */}
        {scanComplete && (
          <View style={styles.energyPath}>
            <View style={[styles.energyLine, { backgroundColor: "#D8A94F44" }]} />
          </View>
        )}

        {/* Compass */}
        <View style={[styles.compass, { backgroundColor: "#00000066" }]}>
          <Text style={styles.compassText}>N</Text>
          <View style={styles.compassRow}>
            <Text style={styles.compassText}>W</Text>
            <View style={[styles.compassDot, { backgroundColor: "#D8A94F" }]} />
            <Text style={styles.compassText}>E</Text>
          </View>
          <Text style={styles.compassText}>S</Text>
        </View>

        {/* Scan status */}
        <View style={[styles.scanStatus, { backgroundColor: "#00000077" }]}>
          <View style={[styles.scanDot, { backgroundColor: scanComplete ? "#4A8C6F" : "#D8A94F" }]} />
          <Text style={styles.scanStatusText}>
            {scanComplete ? "Analysis complete — 5 suggestions found" : "Scanning room…"}
          </Text>
        </View>

        {/* AR Markers */}
        {scanComplete &&
          AR_MARKERS.map((marker) => (
            <TouchableOpacity
              key={marker.id}
              style={[
                styles.arMarker,
                {
                  left: `${marker.x}%`,
                  top: `${marker.y}%`,
                  backgroundColor: ACTION_COLORS[marker.action] + "DD",
                },
                selectedMarker?.id === marker.id && styles.arMarkerSelected,
              ]}
              onPress={() =>
                setSelectedMarker(selectedMarker?.id === marker.id ? null : marker)
              }
              activeOpacity={0.85}
            >
              <Text style={styles.arMarkerText}>
                {marker.action === "move"
                  ? "↔"
                  : marker.action === "remove"
                  ? "✕"
                  : marker.action === "include"
                  ? "+"
                  : "↺"}{" "}
                {marker.label}
              </Text>
            </TouchableOpacity>
          ))}

        {/* Tooltip */}
        {selectedMarker && (
          <View style={[styles.tooltip, { backgroundColor: "#F8F3EAF0", borderColor: ACTION_COLORS[selectedMarker.action] }]}>
            <View style={styles.tooltipHeader}>
              <View style={[styles.tooltipBadge, { backgroundColor: ACTION_COLORS[selectedMarker.action] + "22" }]}>
                <Text style={[styles.tooltipAction, { color: ACTION_COLORS[selectedMarker.action] }]}>
                  {ACTION_LABELS[selectedMarker.action]}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedMarker(null)}>
                <Text style={{ color: "#7A8C7F", fontSize: 18 }}>✕</Text>
              </TouchableOpacity>
            </View>
            <Text style={[styles.tooltipTitle, { color: "#263D35" }]}>
              {selectedMarker.step.title}
            </Text>
            <Text style={[styles.tooltipDesc, { color: "#7A8C7F" }]} numberOfLines={3}>
              {selectedMarker.step.description}
            </Text>
          </View>
        )}
      </View>

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={[styles.closeBtn, { backgroundColor: "#00000066" }]}
          onPress={() => router.back()}
        >
          <Text style={styles.closeBtnText}>← Back</Text>
        </TouchableOpacity>
        <View style={[styles.modeTag, { backgroundColor: "#D8A94F" }]}>
          <Text style={styles.modeTagText}>AR Mode</Text>
        </View>
      </View>

      {/* Bottom CTA */}
      <View style={styles.bottomBar}>
        <View style={styles.markerSummary}>
          {(["move", "remove", "include", "replace"] as ActionType[]).map((a) => {
            const count = AR_MARKERS.filter((m) => m.action === a).length;
            if (!count) return null;
            return (
              <View key={a} style={styles.markerCount}>
                <View style={[styles.markerCountDot, { backgroundColor: ACTION_COLORS[a] }]} />
                <Text style={styles.markerCountText}>{count}</Text>
              </View>
            );
          })}
        </View>
        <TouchableOpacity
          style={[styles.planBtn, { backgroundColor: "#F8F3EA" }]}
          onPress={() =>
            router.push({ pathname: "/guidance-player", params: { roomId: "r1" } })
          }
          activeOpacity={0.85}
        >
          <Text style={[styles.planBtnText, { color: "#263D35" }]}>See My Full Plan →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1C2419" },
  cameraBackground: { flex: 1, position: "relative" },
  roomLines: { ...StyleSheet.absoluteFillObject },
  floorLine: {
    position: "absolute",
    bottom: "30%",
    left: 0,
    right: 0,
    borderTopWidth: 1,
    transform: [{ perspective: 300 }],
  },
  wallLineLeft: {
    position: "absolute",
    top: "10%",
    bottom: "30%",
    left: "25%",
    borderRightWidth: 1,
  },
  wallLineRight: {
    position: "absolute",
    top: "10%",
    bottom: "30%",
    right: "20%",
    borderLeftWidth: 1,
  },
  energyPath: {
    position: "absolute",
    bottom: "32%",
    left: "10%",
    right: "10%",
    height: 2,
  },
  energyLine: { flex: 1, height: 2, borderRadius: 1 },
  compass: {
    position: "absolute",
    top: 80,
    left: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  compassText: { color: "#BFD0C1", fontSize: 9, fontWeight: "700" },
  compassRow: { flexDirection: "row", alignItems: "center", gap: 2 },
  compassDot: { width: 5, height: 5, borderRadius: 3 },
  scanStatus: {
    position: "absolute",
    top: 80,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    maxWidth: 220,
  },
  scanDot: { width: 8, height: 8, borderRadius: 4 },
  scanStatusText: { color: "#F8F3EA", fontSize: 12, fontWeight: "500" },
  arMarker: {
    position: "absolute",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#ffffff44",
  },
  arMarkerSelected: { borderColor: "#F8F3EA", borderWidth: 2 },
  arMarkerText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  tooltip: {
    position: "absolute",
    bottom: 160,
    left: 20,
    right: 20,
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    gap: 8,
  },
  tooltipHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  tooltipBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  tooltipAction: { fontSize: 12, fontWeight: "700" },
  tooltipTitle: { fontSize: 15, fontWeight: "700" },
  tooltipDesc: { fontSize: 13, lineHeight: 19 },
  topBar: {
    position: "absolute",
    top: 56,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  closeBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  closeBtnText: { color: "#F8F3EA", fontSize: 14, fontWeight: "600" },
  modeTag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  modeTagText: { color: "#fff", fontSize: 12, fontWeight: "800" },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1C2419EE",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 12,
  },
  markerSummary: { flexDirection: "row", gap: 14, justifyContent: "center" },
  markerCount: { flexDirection: "row", alignItems: "center", gap: 5 },
  markerCountDot: { width: 10, height: 10, borderRadius: 5 },
  markerCountText: { color: "#F8F3EA", fontSize: 14, fontWeight: "700" },
  planBtn: {
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: "center",
  },
  planBtnText: { fontSize: 16, fontWeight: "700" },
});
