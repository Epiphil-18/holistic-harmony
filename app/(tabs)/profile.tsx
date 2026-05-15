import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { SAMPLE_ROOMS, ACTION_COLORS, INTENTIONS } from "@/lib/feng-shui-data";

export default function ProfileScreen() {
  const colors = useColors();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [tone, setTone] = useState<"gentle" | "direct" | "detailed">("gentle");

  const handleResetOnboarding = async () => {
    await AsyncStorage.removeItem("qispace_onboarded");
    router.replace("/onboarding");
  };

  return (
    <ScreenContainer containerClassName="bg-background">
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Profile</Text>
        </View>

        {/* Avatar + Name */}
        <View style={[styles.avatarCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: "#BFD0C1" }]}>
            <Text style={styles.avatarEmoji}>🌿</Text>
          </View>
          <View style={styles.avatarInfo}>
            <Text style={[styles.userName, { color: colors.foreground }]}>Your Space</Text>
            <Text style={[styles.userSub, { color: colors.muted }]}>
              {SAMPLE_ROOMS.length} spaces scanned
            </Text>
          </View>
          <View style={[styles.overallScore, { backgroundColor: "#D8A94F22" }]}>
            <Text style={[styles.overallScoreNum, { color: "#D8A94F" }]}>62</Text>
            <Text style={[styles.overallScoreLabel, { color: "#D8A94F" }]}>Chi</Text>
          </View>
        </View>

        {/* My Intentions */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>My Intentions</Text>
        <View style={styles.intentionsRow}>
          {INTENTIONS.map((intent) => (
            <View
              key={intent.id}
              style={[
                styles.intentionChip,
                {
                  backgroundColor:
                    intent.id === "calm" || intent.id === "focus"
                      ? colors.primary + "11"
                      : colors.surface,
                  borderColor:
                    intent.id === "calm" || intent.id === "focus"
                      ? colors.primary + "44"
                      : colors.border,
                },
              ]}
            >
              <Text style={styles.intentionEmoji}>{intent.icon}</Text>
              <Text
                style={[
                  styles.intentionLabel,
                  {
                    color:
                      intent.id === "calm" || intent.id === "focus"
                        ? colors.foreground
                        : colors.muted,
                  },
                ]}
              >
                {intent.label}
              </Text>
            </View>
          ))}
        </View>

        {/* My Spaces */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>My Spaces</Text>
        <View style={styles.spacesList}>
          {SAMPLE_ROOMS.map((room) => (
            <TouchableOpacity
              key={room.id}
              style={[styles.spaceCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() =>
                router.push({ pathname: "/guidance-player", params: { roomId: room.id } })
              }
              activeOpacity={0.8}
            >
              <Text style={styles.spaceEmoji}>
                {room.type === "living"
                  ? "🛋️"
                  : room.type === "bedroom"
                  ? "🛏️"
                  : room.type === "office"
                  ? "💼"
                  : "🏠"}
              </Text>
              <View style={styles.spaceInfo}>
                <Text style={[styles.spaceName, { color: colors.foreground }]}>{room.name}</Text>
                <Text style={[styles.spaceMeta, { color: colors.muted }]}>
                  Scanned {room.scannedAt} · {room.guidance.length} steps
                </Text>
                <View style={styles.actionDots}>
                  {(["move", "remove", "include"] as const).map((a) => (
                    <View key={a} style={[styles.actionDot, { backgroundColor: ACTION_COLORS[a] }]} />
                  ))}
                </View>
              </View>
              <View style={[styles.spaceScore, { backgroundColor: "#D8A94F22" }]}>
                <Text style={[styles.spaceScoreNum, { color: "#D8A94F" }]}>{room.chiScore}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Guidance Tone */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Guidance Tone</Text>
        <View style={[styles.toneCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {(["gentle", "direct", "detailed"] as const).map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.toneOption,
                {
                  backgroundColor: tone === t ? colors.primary : "transparent",
                  borderColor: tone === t ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setTone(t)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.toneLabel,
                  { color: tone === t ? colors.background : colors.foreground },
                ]}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Settings */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Settings</Text>
        <View style={[styles.settingsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>
              Daily Feng Shui Tips
            </Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.background}
            />
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <TouchableOpacity style={styles.settingRow} onPress={handleResetOnboarding} activeOpacity={0.7}>
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>
              View Onboarding Again
            </Text>
            <Text style={[styles.settingArrow, { color: colors.muted }]}>→</Text>
          </TouchableOpacity>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: colors.muted }]}>Version</Text>
            <Text style={[styles.settingValue, { color: colors.muted }]}>QiSpace 1.0</Text>
          </View>
        </View>

        {/* About */}
        <View style={[styles.aboutCard, { backgroundColor: "#BFD0C122", borderColor: "#BFD0C144" }]}>
          <Text style={styles.aboutEmoji}>🌿</Text>
          <Text style={[styles.aboutText, { color: colors.foreground }]}>
            QiSpace — Feng Shui AI for a better flow
          </Text>
          <Text style={[styles.aboutSub, { color: colors.muted }]}>
            Helping you harmonize your personal space, one room at a time.
          </Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },
  header: { marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: "700", letterSpacing: -0.5 },
  avatarCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginBottom: 24,
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEmoji: { fontSize: 28 },
  avatarInfo: { flex: 1 },
  userName: { fontSize: 18, fontWeight: "700" },
  userSub: { fontSize: 13, marginTop: 2 },
  overallScore: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  overallScoreNum: { fontSize: 18, fontWeight: "800" },
  overallScoreLabel: { fontSize: 10, fontWeight: "600" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  intentionsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 },
  intentionChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 1,
    gap: 6,
  },
  intentionEmoji: { fontSize: 16 },
  intentionLabel: { fontSize: 13, fontWeight: "600" },
  spacesList: { gap: 10, marginBottom: 24 },
  spaceCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  spaceEmoji: { fontSize: 28 },
  spaceInfo: { flex: 1, gap: 4 },
  spaceName: { fontSize: 15, fontWeight: "700" },
  spaceMeta: { fontSize: 12 },
  actionDots: { flexDirection: "row", gap: 4 },
  actionDot: { width: 7, height: 7, borderRadius: 4 },
  spaceScore: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  spaceScoreNum: { fontSize: 16, fontWeight: "800" },
  toneCard: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    padding: 6,
    marginBottom: 24,
    gap: 4,
  },
  toneOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  toneLabel: { fontSize: 13, fontWeight: "600" },
  settingsCard: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingLabel: { fontSize: 15 },
  settingArrow: { fontSize: 18 },
  settingValue: { fontSize: 14 },
  divider: { height: 0.5, marginHorizontal: 16 },
  aboutCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    alignItems: "center",
    gap: 8,
  },
  aboutEmoji: { fontSize: 32 },
  aboutText: { fontSize: 15, fontWeight: "700", textAlign: "center" },
  aboutSub: { fontSize: 13, textAlign: "center", lineHeight: 20 },
});
