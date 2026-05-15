import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { DAILY_TIPS, SAMPLE_ROOMS, ACTION_COLORS } from "@/lib/feng-shui-data";

function ChiScoreRing({ score, size = 100 }: { score: number; size?: number }) {
  const colors = useColors();
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      {/* Background ring */}
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 8,
          borderColor: colors.border,
        }}
      />
      {/* Score text */}
      <View style={{ alignItems: "center" }}>
        <Text style={{ fontSize: size * 0.28, fontWeight: "700", color: colors.foreground }}>
          {score}
        </Text>
        <Text style={{ fontSize: size * 0.12, color: colors.muted, fontWeight: "500" }}>
          Chi Score
        </Text>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const [tipIndex] = useState(0);
  const tip = DAILY_TIPS[tipIndex];

  return (
    <ScreenContainer containerClassName="bg-background">
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.muted }]}>Good morning</Text>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Your Space</Text>
          </View>
          <Image
            source={require("@/assets/images/icon.png")}
            style={[styles.logoMark, { borderRadius: 12 }]}
            resizeMode="contain"
          />
        </View>

        {/* Chi Score Card */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.chiRow}>
            <View style={styles.chiLeft}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                Overall Chi Score
              </Text>
              <Text style={[styles.cardSubtitle, { color: colors.muted }]}>
                Based on your last scan
              </Text>
              <View style={[styles.badge, { backgroundColor: "#D8A94F22" }]}>
                <Text style={[styles.badgeText, { color: "#D8A94F" }]}>
                  3 improvements ready
                </Text>
              </View>
            </View>
            <ChiScoreRing score={62} size={90} />
          </View>
        </View>

        {/* Scan CTA */}
        <TouchableOpacity
          style={[styles.scanBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.push("/(tabs)/scan")}
          activeOpacity={0.85}
        >
          <Text style={styles.scanBtnIcon}>📷</Text>
          <View style={styles.scanBtnText}>
            <Text style={[styles.scanBtnTitle, { color: colors.background }]}>
              Scan a Room
            </Text>
            <Text style={[styles.scanBtnSub, { color: colors.background + "BB" }]}>
              360° Feng Shui analysis
            </Text>
          </View>
          <Text style={[styles.scanArrow, { color: colors.background }]}>→</Text>
        </TouchableOpacity>

        {/* Daily Tip */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Daily Tip</Text>
          <Text style={[styles.sectionBadge, { color: colors.muted }]}>{tip.element} Element</Text>
        </View>
        <View style={[styles.tipCard, { backgroundColor: "#BFD0C133", borderColor: "#BFD0C166" }]}>
          <Text style={styles.tipEmoji}>{tip.icon}</Text>
          <View style={styles.tipContent}>
            <Text style={[styles.tipTitle, { color: colors.foreground }]}>{tip.title}</Text>
            <Text style={[styles.tipBody, { color: colors.muted }]} numberOfLines={3}>
              {tip.body}
            </Text>
          </View>
        </View>

        {/* Saved Rooms */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>My Spaces</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={SAMPLE_ROOMS}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.roomsList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.roomCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => router.push({ pathname: "/guidance-player", params: { roomId: item.id } })}
              activeOpacity={0.8}
            >
              <View style={styles.roomCardTop}>
                <Text style={styles.roomEmoji}>
                  {item.type === "living" ? "🛋️" : item.type === "bedroom" ? "🛏️" : item.type === "office" ? "💼" : "🏠"}
                </Text>
                <View style={[styles.scorePill, { backgroundColor: colors.background }]}>
                  <Text style={[styles.scorePillText, { color: colors.foreground }]}>
                    {item.chiScore}
                  </Text>
                </View>
              </View>
              <Text style={[styles.roomName, { color: colors.foreground }]}>{item.name}</Text>
              <Text style={[styles.roomMeta, { color: colors.muted }]}>
                {item.guidance.length} suggestions · {item.scannedAt}
              </Text>
              <View style={styles.actionDots}>
                {(["move", "remove", "include", "replace"] as const).slice(0, 3).map((a) => (
                  <View
                    key={a}
                    style={[styles.actionDot, { backgroundColor: ACTION_COLORS[a] }]}
                  />
                ))}
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Five Elements Quick Guide */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Five Elements</Text>
        </View>
        <View style={[styles.elementsRow]}>
          {[
            { name: "Wood", emoji: "🌿", color: "#4A8C6F" },
            { name: "Fire", emoji: "🔥", color: "#B05A4A" },
            { name: "Earth", emoji: "🪨", color: "#D8A94F" },
            { name: "Metal", emoji: "⚪", color: "#7A8C7F" },
            { name: "Water", emoji: "💧", color: "#4A7FA5" },
          ].map((el) => (
            <View
              key={el.name}
              style={[styles.elementChip, { backgroundColor: el.color + "22", borderColor: el.color + "44" }]}
            >
              <Text style={styles.elementEmoji}>{el.emoji}</Text>
              <Text style={[styles.elementName, { color: el.color }]}>{el.name}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  greeting: { fontSize: 14, fontWeight: "500", marginBottom: 2 },
  headerTitle: { fontSize: 28, fontWeight: "700", letterSpacing: -0.5 },
  logoMark: { width: 44, height: 44 },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
  },
  chiRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  chiLeft: { flex: 1, gap: 6 },
  cardTitle: { fontSize: 17, fontWeight: "600" },
  cardSubtitle: { fontSize: 13 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 12, fontWeight: "600" },
  scanBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
    gap: 14,
  },
  scanBtnIcon: { fontSize: 28 },
  scanBtnText: { flex: 1 },
  scanBtnTitle: { fontSize: 17, fontWeight: "700" },
  scanBtnSub: { fontSize: 13, marginTop: 2 },
  scanArrow: { fontSize: 22, fontWeight: "600" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700" },
  sectionBadge: { fontSize: 12, fontWeight: "500" },
  seeAll: { fontSize: 14, fontWeight: "600" },
  tipCard: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 24,
    gap: 14,
    alignItems: "flex-start",
  },
  tipEmoji: { fontSize: 32 },
  tipContent: { flex: 1 },
  tipTitle: { fontSize: 15, fontWeight: "700", marginBottom: 4 },
  tipBody: { fontSize: 14, lineHeight: 20 },
  roomsList: { paddingRight: 20, gap: 14 },
  roomCard: {
    width: 180,
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 6,
  },
  roomCardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 4 },
  roomEmoji: { fontSize: 28 },
  scorePill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  scorePillText: { fontSize: 13, fontWeight: "700" },
  roomName: { fontSize: 15, fontWeight: "700" },
  roomMeta: { fontSize: 12 },
  actionDots: { flexDirection: "row", gap: 5, marginTop: 4 },
  actionDot: { width: 8, height: 8, borderRadius: 4 },
  elementsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  elementChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  elementEmoji: { fontSize: 16 },
  elementName: { fontSize: 13, fontWeight: "600" },
});
