import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { ROOM_TYPES, INTENTIONS, type RoomType, type Intention } from "@/lib/feng-shui-data";

const { width } = Dimensions.get("window");

function CameraViewSim({ onScan }: { onScan: () => void }) {
  const colors = useColors();
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleStartScan = () => {
    setScanning(true);
    setProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => onScan(), 400);
      }
    }, 80);
  };

  return (
    <View style={[styles.cameraView, { backgroundColor: "#1A2018" }]}>
      {/* Simulated room view */}
      <View style={styles.cameraOverlay}>
        {/* Corner guides */}
        {[
          { top: 20, left: 20 },
          { top: 20, right: 20 },
          { bottom: 20, left: 20 },
          { bottom: 20, right: 20 },
        ].map((pos, i) => (
          <View
            key={i}
            style={[
              styles.cornerGuide,
              pos,
              {
                borderColor: scanning ? "#D8A94F" : "#BFD0C1",
              },
            ]}
          />
        ))}

        {/* Center reticle */}
        <View style={styles.reticle}>
          <View style={[styles.reticleInner, { borderColor: scanning ? "#D8A94F" : "#BFD0C1" }]} />
        </View>

        {/* Panorama progress arc */}
        {scanning && (
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: "#D8A94F" }]} />
          </View>
        )}

        {/* Scan label */}
        <View style={styles.scanLabel}>
          <Text style={styles.scanLabelText}>
            {scanning
              ? progress < 100
                ? `Scanning… ${progress}%`
                : "Analysis complete ✓"
              : "Point at your room and slowly pan 360°"}
          </Text>
        </View>

        {/* Floating AR markers (decorative) */}
        {!scanning && (
          <>
            <View style={[styles.arMarker, { top: "30%", left: "20%", backgroundColor: "#4A7FA5CC" }]}>
              <Text style={styles.arMarkerText}>↔ Move</Text>
            </View>
            <View style={[styles.arMarker, { top: "50%", right: "15%", backgroundColor: "#4A8C6FCC" }]}>
              <Text style={styles.arMarkerText}>+ Include</Text>
            </View>
            <View style={[styles.arMarker, { bottom: "30%", left: "30%", backgroundColor: "#B05A4ACC" }]}>
              <Text style={styles.arMarkerText}>✕ Remove</Text>
            </View>
          </>
        )}
      </View>

      {/* Scan button */}
      <View style={styles.cameraBottom}>
        <TouchableOpacity
          style={[
            styles.captureBtn,
            { backgroundColor: scanning ? "#D8A94F" : "#F8F3EA" },
          ]}
          onPress={handleStartScan}
          disabled={scanning}
          activeOpacity={0.85}
        >
          <View
            style={[
              styles.captureBtnInner,
              { backgroundColor: scanning ? "#D8A94FAA" : "#263D35" },
            ]}
          />
        </TouchableOpacity>
        <Text style={styles.captureHint}>
          {scanning ? "Hold steady…" : "Tap to begin scan"}
        </Text>
      </View>
    </View>
  );
}

export default function ScanScreen() {
  const colors = useColors();
  const router = useRouter();
  const [selectedRoom, setSelectedRoom] = useState<RoomType>("living");
  const [selectedIntention, setSelectedIntention] = useState<Intention>("calm");
  const [mode, setMode] = useState<"setup" | "camera" | "ar">("setup");

  const handleScanComplete = () => {
    router.push({
      pathname: "/ar-guide",
      params: { roomType: selectedRoom, intention: selectedIntention },
    });
  };

  if (mode === "camera") {
    return (
      <View style={styles.fullScreen}>
        <CameraViewSim onScan={handleScanComplete} />
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => setMode("setup")}
        >
          <Text style={styles.backBtnText}>← Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScreenContainer containerClassName="bg-background">
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Scan a Room</Text>
          <Text style={[styles.headerSub, { color: colors.muted }]}>
            Set your room type and intention before scanning
          </Text>
        </View>

        {/* AR Mode Banner */}
        <TouchableOpacity
          style={[styles.arBanner, { backgroundColor: "#263D3511", borderColor: "#263D3533" }]}
          onPress={() => setMode("camera")}
          activeOpacity={0.8}
        >
          <Text style={styles.arBannerEmoji}>🔮</Text>
          <View style={styles.arBannerText}>
            <Text style={[styles.arBannerTitle, { color: colors.foreground }]}>
              AR Camera Mode
            </Text>
            <Text style={[styles.arBannerSub, { color: colors.muted }]}>
              Scan with live AI overlay markers
            </Text>
          </View>
          <View style={[styles.arBadge, { backgroundColor: "#D8A94F" }]}>
            <Text style={styles.arBadgeText}>NEW</Text>
          </View>
        </TouchableOpacity>

        {/* Room Type */}
        <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Room Type</Text>
        <View style={styles.optionGrid}>
          {ROOM_TYPES.map((rt) => (
            <TouchableOpacity
              key={rt.id}
              style={[
                styles.optionChip,
                {
                  backgroundColor:
                    selectedRoom === rt.id ? colors.primary : colors.surface,
                  borderColor:
                    selectedRoom === rt.id ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedRoom(rt.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.optionEmoji}>{rt.icon}</Text>
              <Text
                style={[
                  styles.optionLabel,
                  {
                    color:
                      selectedRoom === rt.id ? colors.background : colors.foreground,
                  },
                ]}
              >
                {rt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Intention */}
        <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Your Intention</Text>
        <View style={styles.intentionList}>
          {INTENTIONS.map((intent) => (
            <TouchableOpacity
              key={intent.id}
              style={[
                styles.intentionCard,
                {
                  backgroundColor:
                    selectedIntention === intent.id ? colors.primary + "11" : colors.surface,
                  borderColor:
                    selectedIntention === intent.id ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedIntention(intent.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.intentionEmoji}>{intent.icon}</Text>
              <View style={styles.intentionText}>
                <Text
                  style={[
                    styles.intentionTitle,
                    {
                      color:
                        selectedIntention === intent.id
                          ? colors.foreground
                          : colors.foreground,
                    },
                  ]}
                >
                  {intent.label}
                </Text>
                <Text style={[styles.intentionDesc, { color: colors.muted }]}>
                  {intent.description}
                </Text>
              </View>
              <View
                style={[
                  styles.intentionCheck,
                  {
                    backgroundColor:
                      selectedIntention === intent.id ? colors.primary : "transparent",
                    borderColor:
                      selectedIntention === intent.id ? colors.primary : colors.border,
                  },
                ]}
              >
                {selectedIntention === intent.id && (
                  <Text style={{ color: colors.background, fontSize: 12 }}>✓</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Begin Scan CTA */}
        <TouchableOpacity
          style={[styles.beginBtn, { backgroundColor: colors.primary }]}
          onPress={() => setMode("camera")}
          activeOpacity={0.85}
        >
          <Text style={[styles.beginBtnText, { color: colors.background }]}>
            Begin AR Scan →
          </Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },
  header: { marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: "700", letterSpacing: -0.5, marginBottom: 6 },
  headerSub: { fontSize: 15, lineHeight: 22 },
  arBanner: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 28,
    gap: 12,
  },
  arBannerEmoji: { fontSize: 28 },
  arBannerText: { flex: 1 },
  arBannerTitle: { fontSize: 15, fontWeight: "700" },
  arBannerSub: { fontSize: 13, marginTop: 2 },
  arBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  arBadgeText: { color: "#fff", fontSize: 10, fontWeight: "800", letterSpacing: 0.5 },
  sectionLabel: { fontSize: 17, fontWeight: "700", marginBottom: 12 },
  optionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 28 },
  optionChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 50,
    borderWidth: 1.5,
    gap: 6,
  },
  optionEmoji: { fontSize: 18 },
  optionLabel: { fontSize: 14, fontWeight: "600" },
  intentionList: { gap: 10, marginBottom: 28 },
  intentionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    gap: 14,
  },
  intentionEmoji: { fontSize: 26 },
  intentionText: { flex: 1 },
  intentionTitle: { fontSize: 15, fontWeight: "700" },
  intentionDesc: { fontSize: 13, marginTop: 2 },
  intentionCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  beginBtn: {
    paddingVertical: 18,
    borderRadius: 50,
    alignItems: "center",
  },
  beginBtnText: { fontSize: 17, fontWeight: "700" },
  // Camera view styles
  fullScreen: { flex: 1, backgroundColor: "#1A2018" },
  cameraView: { flex: 1 },
  cameraOverlay: { flex: 1, position: "relative", justifyContent: "center", alignItems: "center" },
  cornerGuide: {
    position: "absolute",
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderRadius: 2,
  },
  reticle: { width: 80, height: 80, alignItems: "center", justifyContent: "center" },
  reticleInner: { width: 60, height: 60, borderWidth: 2, borderRadius: 30 },
  progressBar: {
    position: "absolute",
    top: 16,
    left: 40,
    right: 40,
    height: 4,
    backgroundColor: "#ffffff22",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: { height: 4, borderRadius: 2 },
  scanLabel: {
    position: "absolute",
    bottom: 100,
    left: 20,
    right: 20,
    alignItems: "center",
  },
  scanLabelText: {
    color: "#F8F3EA",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    backgroundColor: "#00000055",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: "hidden",
  },
  arMarker: {
    position: "absolute",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  arMarkerText: { color: "#fff", fontSize: 13, fontWeight: "600" },
  cameraBottom: {
    height: 140,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#1A2018",
  },
  captureBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#ffffff44",
  },
  captureBtnInner: { width: 52, height: 52, borderRadius: 26 },
  captureHint: { color: "#BFD0C1", fontSize: 13 },
  backBtn: {
    position: "absolute",
    top: 60,
    left: 20,
    backgroundColor: "#00000066",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backBtnText: { color: "#F8F3EA", fontSize: 14, fontWeight: "600" },
});
