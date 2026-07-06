import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { SAMPLE_ROOMS } from "@/lib/feng-shui-data";

function ChiScoreRing({ score, size = 100 }: { score: number; size?: number }) {
  const colors = useColors();
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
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

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: 20,
      paddingVertical: 24,
      gap: 24,
    },
    greeting: {
      fontSize: 28,
      fontWeight: "700",
      color: colors.foreground,
      marginBottom: 8,
    },
    subGreeting: {
      fontSize: 14,
      color: colors.muted,
      marginBottom: 16,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 12,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: colors.foreground,
    },
    cardDesc: {
      fontSize: 14,
      color: colors.muted,
      lineHeight: 20,
    },
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 8,
    },
    buttonText: {
      color: colors.background,
      fontSize: 14,
      fontWeight: "600",
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 40,
      gap: 16,
    },
    emptyIcon: {
      fontSize: 64,
      marginBottom: 8,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: "600",
      color: colors.foreground,
      textAlign: "center",
    },
    emptyDesc: {
      fontSize: 14,
      color: colors.muted,
      textAlign: "center",
      maxWidth: 280,
      lineHeight: 20,
    },
    savedRoomsContainer: {
      gap: 12,
    },
    roomItem: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    roomInfo: {
      flex: 1,
      gap: 4,
    },
    roomName: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.foreground,
    },
    roomMeta: {
      fontSize: 12,
      color: colors.muted,
    },
    roomScore: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.primary,
    },
  });

  return (
    <ScreenContainer className="flex-1 bg-background" style={{ overflow: "hidden" }}>
      {/* HH Watermark Background */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: "center",
          alignItems: "center",
          opacity: 0.3,
          pointerEvents: "none",
        }}
      >
        <Text
          style={{
            fontSize: 200,
            fontWeight: "700",
            color: colors.primary,
            opacity: 0.3,
          }}
        >
          HH
        </Text>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View>
            <Text style={styles.greeting}>Welcome to Holistic Harmony</Text>
            <Text style={styles.subGreeting}>Your AI-powered Feng Shui guide</Text>
          </View>

          {/* Scan CTA */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📸 Scan Your Room</Text>
            <Text style={styles.cardDesc}>
              Upload a photo of your space. Holistic Harmony's AI will analyze the layout and provide personalized Feng Shui recommendations.
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/(tabs)/scan")}
            >
              <Text style={styles.buttonText}>Start Scan</Text>
            </TouchableOpacity>
          </View>

          {/* Saved Rooms Section */}
          {SAMPLE_ROOMS.length > 0 ? (
            <View>
              <Text style={styles.cardTitle}>🏠 Your Saved Spaces</Text>
              <View style={styles.savedRoomsContainer}>
                {SAMPLE_ROOMS.map((room) => (
                  <TouchableOpacity
                    key={room.id}
                    style={styles.roomItem}
                    onPress={() => router.push({
                      pathname: "/(tabs)/guide",
                      params: { roomId: room.id },
                    })}
                  >
                    <View style={styles.roomInfo}>
                      <Text style={styles.roomName}>{room.name}</Text>
                      <Text style={styles.roomMeta}>
                        {room.type} • {room.scannedAt}
                      </Text>
                    </View>
                    <View style={{ alignItems: "center" }}>
                      <ChiScoreRing score={room.chiScore} size={60} />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>✨</Text>
              <Text style={styles.emptyTitle}>No Scans Yet</Text>
              <Text style={styles.emptyDesc}>
                Start by scanning your first room to receive personalized Feng Shui guidance.
              </Text>
            </View>
          )}

          {/* Info Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>💡 How It Works</Text>
            <Text style={styles.cardDesc}>
              Upload a photo of your room. Our AI analyzes the space using Feng Shui principles and provides actionable recommendations to improve your Chi score.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
