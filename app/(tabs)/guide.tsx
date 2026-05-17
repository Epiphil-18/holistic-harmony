import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import {
  ACTION_COLORS,
  ACTION_LABELS,
  type ActionType,
  type GuidanceStep,
} from "@/lib/feng-shui-data";

const FILTER_OPTIONS: { id: ActionType | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "move", label: "Move" },
  { id: "remove", label: "Remove" },
  { id: "include", label: "Include" },
  { id: "replace", label: "Replace" },
];

export default function GuideScreen() {
  const colors = useColors();
  const router = useRouter();
  const { roomId } = useLocalSearchParams();
  const [filter, setFilter] = useState<ActionType | "all">("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  // Real guidance data would come from the room or AI analysis
  const guidance: GuidanceStep[] = [];

  const filtered =
    filter === "all"
      ? guidance
      : guidance.filter((g) => g.action === filter);

  // Empty state when no guidance data exists
  if (guidance.length === 0) {
    return (
      <ScreenContainer containerClassName="bg-background">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 20 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ alignItems: "center", gap: 16 }}>
            <Text style={{ fontSize: 64 }}>🔍</Text>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              No Guidance Yet
            </Text>
            <Text style={[styles.emptyDesc, { color: colors.muted }]}>
              Scan a room to receive AI-powered Feng Shui recommendations tailored to your space.
            </Text>
            <TouchableOpacity
              style={[styles.emptyButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/(tabs)/scan")}
            >
              <Text style={[styles.emptyButtonText, { color: colors.background }]}>
                Scan a Room
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ScreenContainer>
    );
  }

  // Display guidance when data exists
  return (
    <ScreenContainer containerClassName="bg-background">
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>
            Guidance Plan
          </Text>
          <Text style={[styles.headerSub, { color: colors.muted }]}>
            Your personalized recommendations
          </Text>
        </View>

        {/* Progress Summary */}
        <View style={[styles.progressCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.progressRow}>
            {(["move", "remove", "include", "replace"] as ActionType[]).map((a) => {
              const count = guidance.filter((g) => g.action === a).length;
              return (
                <View key={a} style={styles.progressItem}>
                  <View style={[styles.progressDot, { backgroundColor: ACTION_COLORS[a] }]} />
                  <Text style={[styles.progressCount, { color: colors.foreground }]}>{count}</Text>
                  <Text style={[styles.progressLabel, { color: colors.muted }]}>
                    {ACTION_LABELS[a]}
                  </Text>
                </View>
              );
            })}
          </View>
          <TouchableOpacity
            style={[styles.startBtn, { backgroundColor: colors.primary }]}
            onPress={() => router.push({ pathname: "/guidance-player", params: { roomId } })}
            activeOpacity={0.85}
          >
            <Text style={[styles.startBtnText, { color: colors.background }]}>
              ▶  Start Guided Session
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTER_OPTIONS.map((f) => (
            <TouchableOpacity
              key={f.id}
              style={[
                styles.filterChip,
                {
                  backgroundColor: filter === f.id ? colors.primary : colors.surface,
                  borderColor: filter === f.id ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setFilter(f.id)}
              activeOpacity={0.8}
            >
              {f.id !== "all" && (
                <View style={[styles.filterDot, { backgroundColor: ACTION_COLORS[f.id as ActionType] }]} />
              )}
              <Text
                style={[
                  styles.filterLabel,
                  { color: filter === f.id ? colors.background : colors.foreground },
                ]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Guidance Steps */}
        <View style={styles.stepsList}>
          {filtered.map((step, index) => (
            <TouchableOpacity
              key={step.id}
              style={[
                styles.stepCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
                expanded === step.id && { borderColor: ACTION_COLORS[step.action] },
              ]}
              onPress={() => setExpanded(expanded === step.id ? null : step.id)}
              activeOpacity={0.85}
            >
              <View style={styles.stepHeader}>
                <View style={styles.stepLeft}>
                  <View
                    style={[
                      styles.actionBadge,
                      { backgroundColor: ACTION_COLORS[step.action] + "22" },
                    ]}
                  >
                    <View
                      style={[styles.actionDot, { backgroundColor: ACTION_COLORS[step.action] }]}
                    />
                    <Text
                      style={[styles.actionLabel, { color: ACTION_COLORS[step.action] }]}
                    >
                      {ACTION_LABELS[step.action]}
                    </Text>
                  </View>
                  {step.priority === "high" && (
                    <View style={[styles.priorityBadge, { backgroundColor: "#D8A94F22" }]}>
                      <Text style={[styles.priorityText, { color: "#D8A94F" }]}>Priority</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.stepIndex, { color: colors.muted }]}>
                  {index + 1}/{filtered.length}
                </Text>
              </View>

              <Text style={[styles.stepTitle, { color: colors.foreground }]}>
                {step.title}
              </Text>
              <Text style={[styles.stepDesc, { color: colors.muted }]} numberOfLines={expanded === step.id ? undefined : 2}>
                {step.description}
              </Text>

              {expanded === step.id && (
                <View style={[styles.whyBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
                  <Text style={[styles.whyLabel, { color: colors.muted }]}>
                    🌿 Why this matters
                  </Text>
                  <Text style={[styles.whyText, { color: colors.foreground }]}>
                    {step.why}
                  </Text>
                  <View style={styles.elementRow}>
                    <Text style={[styles.elementLabel, { color: colors.muted }]}>Element:</Text>
                    <Text style={[styles.elementValue, { color: colors.foreground }]}>
                      {step.element}
                    </Text>
                  </View>
                </View>
              )}

              <Text style={[styles.expandHint, { color: colors.muted }]}>
                {expanded === step.id ? "Tap to collapse ↑" : "Tap to learn more ↓"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },
  header: { marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: "700", letterSpacing: -0.5, marginBottom: 4 },
  headerSub: { fontSize: 14 },
  progressCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginBottom: 20,
    gap: 16,
  },
  progressRow: { flexDirection: "row", justifyContent: "space-around" },
  progressItem: { alignItems: "center", gap: 4 },
  progressDot: { width: 12, height: 12, borderRadius: 6 },
  progressCount: { fontSize: 20, fontWeight: "700" },
  progressLabel: { fontSize: 11, fontWeight: "500" },
  startBtn: { paddingVertical: 14, borderRadius: 50, alignItems: "center" },
  startBtnText: { fontSize: 15, fontWeight: "700" },
  filterRow: { paddingBottom: 16, gap: 8, paddingRight: 20 },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 1.5,
    gap: 6,
  },
  filterDot: { width: 8, height: 8, borderRadius: 4 },
  filterLabel: { fontSize: 13, fontWeight: "600" },
  stepsList: { gap: 12 },
  stepCard: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 16,
    gap: 10,
  },
  stepHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  stepLeft: { flexDirection: "row", gap: 8, alignItems: "center" },
  actionBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
  },
  actionDot: { width: 7, height: 7, borderRadius: 4 },
  actionLabel: { fontSize: 12, fontWeight: "700" },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  priorityText: { fontSize: 11, fontWeight: "600" },
  stepIndex: { fontSize: 12 },
  stepTitle: { fontSize: 16, fontWeight: "700", lineHeight: 22 },
  stepDesc: { fontSize: 14, lineHeight: 21 },
  whyBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  whyLabel: { fontSize: 12, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },
  whyText: { fontSize: 14, lineHeight: 21 },
  elementRow: { flexDirection: "row", gap: 6 },
  elementLabel: { fontSize: 12 },
  elementValue: { fontSize: 12, fontWeight: "600" },
  expandHint: { fontSize: 12, textAlign: "right" },
  emptyTitle: { fontSize: 20, fontWeight: "600", textAlign: "center" },
  emptyDesc: { fontSize: 14, textAlign: "center", maxWidth: 280, lineHeight: 20 },
  emptyButton: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, marginTop: 16 },
  emptyButtonText: { fontSize: 14, fontWeight: "600" },
});
