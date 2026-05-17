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
  { id: "m1", action: "move", label: "Sofa", x: 22, y: 38, step: { id: "1", action: "move", title: "Reposition Sofa", description: "Move sofa to face the door", why: "Improves flow", element: "wood", priority: "high" } },
  { id: "m2", action: "remove", label: "Lamp", x: 68, y: 52, step: { id: "2", action: "remove", title: "Remove Lamp", description: "Remove broken lamp", why: "Clears stagnant energy", element: "fire", priority: "medium" } },
  { id: "m3", action: "include", label: "Plant", x: 45, y: 28, step: { id: "3", action: "include", title: "Add Plant", description: "Add green plant to corner", why: "Brings life energy", element: "wood", priority: "medium" } },
  { id: "m4", action: "replace", label: "Mirror", x: 78, y: 35, step: { id: "4", action: "replace", title: "Replace Mirror", description: "Replace with larger mirror", why: "Expands space", element: "metal", priority: "low" } },
  { id: "m5", action: "include", label: "Light", x: 30, y: 62, step: { id: "5", action: "include", title: "Add Light", description: "Add ambient lighting", why: "Brightens energy", element: "fire", priority: "high" } },
];

export default function ARGuideScreen() {
  const colors = useColors();
  const router = useRouter();
  const { roomType, intention } = useLocalSearchParams<{ roomType: string; intention: string }>();
  const [selectedMarker, setSelectedMarker] = useState<ARMarker | null>(null);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();
    return () => pulseAnimation.stop();
  }, [pulseAnim]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    cameraArea: {
      flex: 1,
      backgroundColor: colors.surface,
      position: "relative",
      overflow: "hidden",
    },
    markerContainer: {
      position: "absolute",
      width: "100%",
      height: "100%",
    },
    marker: {
      position: "absolute",
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 2,
    },
    markerLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.background,
      textAlign: "center",
    },
    infoPanel: {
      backgroundColor: colors.surface,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      padding: 16,
      gap: 12,
    },
    infoPanelTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.foreground,
    },
    infoPanelText: {
      fontSize: 14,
      color: colors.muted,
      lineHeight: 20,
    },
    actionBadge: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginTop: 8,
    },
    actionLabel: {
      fontSize: 12,
      fontWeight: "600",
      paddingVertical: 4,
      paddingHorizontal: 8,
      borderRadius: 4,
      overflow: "hidden",
    },
    closeButton: {
      marginTop: 12,
      paddingVertical: 12,
      paddingHorizontal: 16,
      backgroundColor: colors.primary,
      borderRadius: 8,
      alignItems: "center",
    },
    closeButtonText: {
      color: colors.background,
      fontSize: 14,
      fontWeight: "600",
    },
    header: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.foreground,
    },
    headerSubtitle: {
      fontSize: 12,
      color: colors.muted,
      marginTop: 4,
    },
  });

  return (
    <ScreenContainer className="flex-1 bg-background">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AR Feng Shui Guide</Text>
          <Text style={styles.headerSubtitle}>
            Tap markers to see recommendations
          </Text>
        </View>

        {/* Camera/AR Area */}
        <View style={styles.cameraArea}>
          <View style={styles.markerContainer}>
            {AR_MARKERS.map((marker) => (
              <TouchableOpacity
                key={marker.id}
                style={[
                  styles.marker,
                  {
                    left: `${marker.x}%`,
                    top: `${marker.y}%`,
                    backgroundColor: ACTION_COLORS[marker.action],
                    borderColor: ACTION_COLORS[marker.action],
                    marginLeft: -30,
                    marginTop: -30,
                  },
                  selectedMarker?.id === marker.id && {
                    borderWidth: 3,
                    transform: [{ scale: 1.3 }],
                  },
                ]}
                onPress={() => setSelectedMarker(marker)}
              >
                <Text style={styles.markerLabel}>{marker.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info Panel */}
        {selectedMarker ? (
          <View style={styles.infoPanel}>
            <Text style={styles.infoPanelTitle}>{selectedMarker.step.title}</Text>
            <Text style={styles.infoPanelText}>{selectedMarker.step.description}</Text>
            <View style={styles.actionBadge}>
              <View
                style={[
                  styles.actionLabel,
                  { backgroundColor: ACTION_COLORS[selectedMarker.action] },
                ]}
              >
                <Text style={{ color: colors.background, fontWeight: "600" }}>
                  {ACTION_LABELS[selectedMarker.action]}
                </Text>
              </View>
              <Text style={{ fontSize: 12, color: colors.muted }}>
                Priority: {selectedMarker.step.priority}
              </Text>
            </View>
            <Text style={[styles.infoPanelText, { marginTop: 8 }]}>
              <Text style={{ fontWeight: "600" }}>Why: </Text>
              {selectedMarker.step.why}
            </Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedMarker(null)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.infoPanel}>
            <Text style={styles.infoPanelTitle}>Scan Your Room</Text>
            <Text style={styles.infoPanelText}>
              Tap any marker on the room to see AI-powered Feng Shui recommendations
            </Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => router.back()}
            >
              <Text style={styles.closeButtonText}>← Back</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}
