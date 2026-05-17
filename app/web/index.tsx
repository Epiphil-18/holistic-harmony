import { ScrollView, View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { SAMPLE_ROOMS } from "@/lib/feng-shui-data";

const { width } = Dimensions.get("window");
const isDesktop = width > 768;

function ChiScoreRing({ score, size = 100 }: { score: number; size?: number }) {
  const colors = useColors();
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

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

export default function WebHomeScreen() {
  const colors = useColors();
  const router = useRouter();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: isDesktop ? 40 : 20,
      paddingVertical: isDesktop ? 40 : 24,
      maxWidth: isDesktop ? 1200 : "100%",
      alignSelf: "center",
      width: "100%",
    },
    header: {
      marginBottom: 32,
      gap: 8,
    },
    greeting: {
      fontSize: isDesktop ? 32 : 24,
      fontWeight: "700",
      color: colors.foreground,
    },
    subGreeting: {
      fontSize: isDesktop ? 16 : 14,
      color: colors.muted,
    },
    grid: {
      gap: 24,
      marginBottom: 32,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 24,
      borderWidth: 1,
      borderColor: colors.border,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: colors.foreground,
      marginBottom: 16,
    },
    cardDesc: {
      fontSize: 14,
      color: colors.muted,
      lineHeight: 20,
      marginBottom: 16,
    },
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: "center",
    },
    buttonText: {
      color: colors.background,
      fontSize: 14,
      fontWeight: "600",
    },
    chiSection: {
      alignItems: "center",
      marginBottom: 32,
      gap: 12,
    },
    chiLabel: {
      fontSize: 14,
      color: colors.muted,
      fontWeight: "500",
    },
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome to QiSpace</Text>
          <Text style={styles.subGreeting}>Your AI-powered Feng Shui guide</Text>
        </View>

        {/* Main Grid */}
        <View style={styles.grid}>
          {/* Scan Room Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📸 Scan Your Room</Text>
            <Text style={styles.cardDesc}>
              Upload a photo of your space. QiSpace's AI will analyze the layout and provide personalized Feng Shui recommendations.
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/(tabs)/scan")}
            >
              <Text style={styles.buttonText}>Start Scan</Text>
            </TouchableOpacity>
          </View>

          {/* How It Works Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>💡 How It Works</Text>
            <Text style={styles.cardDesc}>
              Upload a photo of your room. Our AI analyzes the space using Feng Shui principles and provides actionable recommendations to improve your Chi score.
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/(tabs)/scan")}
            >
              <Text style={styles.buttonText}>Learn More</Text>
            </TouchableOpacity>
          </View>

          {/* Saved Rooms Card */}
          {SAMPLE_ROOMS.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🏠 Your Saved Spaces</Text>
              <Text style={styles.cardDesc}>
                You have {SAMPLE_ROOMS.length} saved room{SAMPLE_ROOMS.length !== 1 ? "s" : ""}. View your progress and recommendations.
              </Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => router.push("/(tabs)/profile")}
              >
                <Text style={styles.buttonText}>View Saved Rooms</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}
