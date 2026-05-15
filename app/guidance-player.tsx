import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import {
  SAMPLE_GUIDANCE,
  ACTION_COLORS,
  ACTION_LABELS,
  type GuidanceStep,
} from "@/lib/feng-shui-data";

const { width } = Dimensions.get("window");

const ACTION_EMOJI: Record<string, string> = {
  move: "↔️",
  remove: "🗑️",
  include: "🌿",
  replace: "🔄",
};

const ACTION_DESCRIPTION: Record<string, string> = {
  move: "Reposition this item to improve Chi flow",
  remove: "Remove this item to clear stagnant energy",
  include: "Add this element to balance the space",
  replace: "Swap this for something that serves you better",
};

function CompletionScreen({
  onDone,
  chiScore,
}: {
  onDone: () => void;
  chiScore?: number;
}) {
  const colors = useColors();
  const improvement = chiScore ? Math.min(40, Math.round(chiScore * 0.4)) : 24;

  return (
    <View style={[styles.completionContainer, { backgroundColor: colors.background }]}>
      <Text style={styles.completionEmoji}>✨</Text>
      <Text style={[styles.completionTitle, { color: colors.foreground }]}>
        Guidance Complete
      </Text>
      <Text style={[styles.completionSub, { color: colors.muted }]}>
        You've reviewed all recommendations for this space.
      </Text>
      <View style={[styles.scoreImprovement, { backgroundColor: "#D8A94F22", borderColor: "#D8A94F44" }]}>
        <Text style={[styles.scoreLabel, { color: "#D8A94F" }]}>Potential Chi Improvement</Text>
        <Text style={[styles.scoreValue, { color: "#D8A94F" }]}>+{improvement} points</Text>
        {chiScore && (
          <Text style={[styles.scoreRange, { color: "#D8A94F" }]}>
            {chiScore} → {Math.min(100, chiScore + improvement)}
          </Text>
        )}
      </View>
      <Text style={[styles.completionNote, { color: colors.muted }]}>
        Start with the high-priority steps first. Even completing one change will shift the energy of your space.
      </Text>
      <TouchableOpacity
        style={[styles.doneBtn, { backgroundColor: colors.primary }]}
        onPress={onDone}
        activeOpacity={0.85}
      >
        <Text style={[styles.doneBtnText, { color: colors.background }]}>
          Return to Home
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function GuidancePlayerScreen() {
  const colors = useColors();
  const router = useRouter();
  const { roomId, analysis } = useLocalSearchParams<{
    roomId: string;
    analysis?: string;
  }>();
  const [currentStep, setCurrentStep] = useState(0);
  const [whyExpanded, setWhyExpanded] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [doneSteps, setDoneSteps] = useState<Set<number>>(new Set());

  // Parse AI analysis if provided, otherwise use sample data
  const analysisData = useMemo(() => {
    if (analysis) {
      try {
        return JSON.parse(analysis);
      } catch (e) {
        console.error("Failed to parse analysis:", e);
        return null;
      }
    }
    return null;
  }, [analysis]);

  const steps: GuidanceStep[] = analysisData?.recommendations || SAMPLE_GUIDANCE;
  const chiScore = analysisData?.chiScore;
  const step = steps[currentStep];
  const progress = (currentStep / steps.length) * 100;

  const handleNext = () => {
    setDoneSteps((prev) => new Set(prev).add(currentStep));
    setWhyExpanded(false);
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleSkip = () => {
    setWhyExpanded(false);
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setWhyExpanded(false);
    } else {
      router.back();
    }
  };

  if (completed) {
    return (
      <ScreenContainer containerClassName="bg-background">
        <CompletionScreen onDone={() => router.replace("/(tabs)")} chiScore={chiScore} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer containerClassName="bg-background">
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={handleBack} activeOpacity={0.7}>
          <Text style={[styles.backBtn, { color: colors.muted }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={[styles.stepCounter, { color: colors.muted }]}>
          Step {currentStep + 1} of {steps.length}
        </Text>
        <TouchableOpacity onPress={() => router.replace("/(tabs)")} activeOpacity={0.7}>
          <Text style={[styles.exitBtn, { color: colors.muted }]}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Progress bar */}
      <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${progress}%`,
              backgroundColor: ACTION_COLORS[step.action],
            },
          ]}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Step dots */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.stepDots}
        >
          {steps.map((s, i) => (
            <TouchableOpacity
              key={s.id}
              onPress={() => {
                setCurrentStep(i);
                setWhyExpanded(false);
              }}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.stepDot,
                  {
                    backgroundColor: doneSteps.has(i)
                      ? ACTION_COLORS[s.action]
                      : i === currentStep
                      ? ACTION_COLORS[s.action] + "66"
                      : colors.border,
                    borderColor: i === currentStep ? ACTION_COLORS[s.action] : "transparent",
                    borderWidth: i === currentStep ? 2 : 0,
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Action type header */}
        <View style={styles.actionHeader}>
          <View
            style={[
              styles.actionTypeBadge,
              { backgroundColor: ACTION_COLORS[step.action] + "22" },
            ]}
          >
            <Text style={styles.actionTypeEmoji}>{ACTION_EMOJI[step.action]}</Text>
            <Text style={[styles.actionTypeLabel, { color: ACTION_COLORS[step.action] }]}>
              {ACTION_LABELS[step.action]}
            </Text>
          </View>
          {step.priority === "high" && (
            <View style={[styles.priorityBadge, { backgroundColor: "#D8A94F22" }]}>
              <Text style={[styles.priorityText, { color: "#D8A94F" }]}>⭐ High Priority</Text>
            </View>
          )}
        </View>

        {/* Main card */}
        <View
          style={[
            styles.mainCard,
            {
              backgroundColor: colors.surface,
              borderColor: ACTION_COLORS[step.action] + "44",
              borderLeftColor: ACTION_COLORS[step.action],
            },
          ]}
        >
          <Text style={[styles.stepTitle, { color: colors.foreground }]}>{step.title}</Text>
          <Text style={[styles.stepDesc, { color: colors.muted }]}>{step.description}</Text>
          <View style={[styles.elementTag, { backgroundColor: colors.background }]}>
            <Text style={[styles.elementTagText, { color: colors.muted }]}>
              🌿 {step.element} Element
            </Text>
          </View>
        </View>

        {/* Why this matters */}
        <TouchableOpacity
          style={[styles.whyToggle, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => setWhyExpanded(!whyExpanded)}
          activeOpacity={0.8}
        >
          <Text style={[styles.whyToggleLabel, { color: colors.foreground }]}>
            🌿 Why this matters
          </Text>
          <Text style={[styles.whyToggleArrow, { color: colors.muted }]}>
            {whyExpanded ? "↑" : "↓"}
          </Text>
        </TouchableOpacity>

        {whyExpanded && (
          <View style={[styles.whyContent, { backgroundColor: "#BFD0C122", borderColor: "#BFD0C144" }]}>
            <Text style={[styles.whyText, { color: colors.foreground }]}>{step.why}</Text>
          </View>
        )}

        {/* Action description */}
        <View style={[styles.actionNote, { backgroundColor: ACTION_COLORS[step.action] + "11", borderColor: ACTION_COLORS[step.action] + "33" }]}>
          <Text style={[styles.actionNoteText, { color: ACTION_COLORS[step.action] }]}>
            {ACTION_DESCRIPTION[step.action]}
          </Text>
        </View>

        {/* Navigation buttons */}
        <View style={styles.navButtons}>
          <TouchableOpacity
            style={[styles.skipBtn, { borderColor: colors.border }]}
            onPress={handleSkip}
            activeOpacity={0.7}
          >
            <Text style={[styles.skipBtnText, { color: colors.muted }]}>Skip</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.doneStepBtn, { backgroundColor: ACTION_COLORS[step.action] }]}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text style={styles.doneStepBtnText}>
              {currentStep === steps.length - 1 ? "Complete ✓" : "Done — Next Step →"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtn: { fontSize: 15, fontWeight: "500" },
  stepCounter: { fontSize: 14, fontWeight: "500" },
  exitBtn: { fontSize: 18, fontWeight: "500" },
  progressTrack: { height: 3, marginHorizontal: 0 },
  progressFill: { height: 3 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },
  stepDots: { gap: 6, paddingBottom: 20, paddingRight: 20 },
  stepDot: { width: 12, height: 12, borderRadius: 6 },
  actionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  actionTypeBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 50,
    gap: 8,
  },
  actionTypeEmoji: { fontSize: 18 },
  actionTypeLabel: { fontSize: 15, fontWeight: "700" },
  priorityBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  priorityText: { fontSize: 12, fontWeight: "600" },
  mainCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 20,
    gap: 12,
    marginBottom: 14,
  },
  stepTitle: { fontSize: 22, fontWeight: "700", lineHeight: 30, letterSpacing: -0.3 },
  stepDesc: { fontSize: 15, lineHeight: 24 },
  elementTag: { alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  elementTagText: { fontSize: 13, fontWeight: "500" },
  whyToggle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 8,
  },
  whyToggleLabel: { fontSize: 15, fontWeight: "600" },
  whyToggleArrow: { fontSize: 16 },
  whyContent: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  whyText: { fontSize: 14, lineHeight: 22 },
  actionNote: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 24,
  },
  actionNoteText: { fontSize: 14, fontWeight: "500", lineHeight: 20 },
  navButtons: { flexDirection: "row", gap: 12 },
  skipBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 50,
    borderWidth: 1.5,
    alignItems: "center",
  },
  skipBtnText: { fontSize: 15, fontWeight: "600" },
  doneStepBtn: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: "center",
  },
  doneStepBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  // Completion screen
  completionContainer: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 20 },
  completionEmoji: { fontSize: 64 },
  completionTitle: { fontSize: 28, fontWeight: "700", textAlign: "center" },
  completionSub: { fontSize: 15, textAlign: "center", lineHeight: 24 },
  scoreImprovement: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    alignItems: "center",
    gap: 4,
    width: "100%",
  },
  scoreLabel: { fontSize: 13, fontWeight: "600" },
  scoreValue: { fontSize: 32, fontWeight: "800" },
  scoreRange: { fontSize: 14 },
  completionNote: { fontSize: 14, textAlign: "center", lineHeight: 22 },
  doneBtn: { paddingVertical: 16, paddingHorizontal: 40, borderRadius: 50 },
  doneBtnText: { fontSize: 16, fontWeight: "700" },
});
