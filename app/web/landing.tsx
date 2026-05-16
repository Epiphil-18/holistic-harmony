import { ScrollView, View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  const colors = useColors();
  const router = useRouter();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingVertical: 24,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      fontSize: 24,
      fontWeight: "700",
      color: colors.foreground,
    },
    hero: {
      paddingVertical: 60,
      paddingHorizontal: 20,
      alignItems: "center",
      gap: 16,
    },
    heroTitle: {
      fontSize: 48,
      fontWeight: "700",
      color: colors.foreground,
      textAlign: "center",
    },
    heroSubtitle: {
      fontSize: 18,
      color: colors.muted,
      textAlign: "center",
      maxWidth: 600,
    },
    ctaButton: {
      backgroundColor: colors.primary,
      paddingVertical: 16,
      paddingHorizontal: 32,
      borderRadius: 12,
      marginTop: 24,
    },
    ctaText: {
      color: colors.background,
      fontSize: 16,
      fontWeight: "600",
    },
    features: {
      paddingVertical: 60,
      paddingHorizontal: 20,
      gap: 32,
    },
    featureTitle: {
      fontSize: 32,
      fontWeight: "700",
      color: colors.foreground,
      textAlign: "center",
      marginBottom: 32,
    },
    featureGrid: {
      gap: 24,
    },
    featureCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 24,
      borderWidth: 1,
      borderColor: colors.border,
    },
    featureCardTitle: {
      fontSize: 20,
      fontWeight: "600",
      color: colors.foreground,
      marginBottom: 12,
    },
    featureCardDesc: {
      fontSize: 14,
      color: colors.muted,
      lineHeight: 20,
    },
    footer: {
      paddingVertical: 32,
      paddingHorizontal: 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      alignItems: "center",
      gap: 16,
    },
    footerText: {
      fontSize: 14,
      color: colors.muted,
    },
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>QiSpace</Text>
        <TouchableOpacity
          onPress={() => router.push("/(tabs)")}
          style={styles.ctaButton}
        >
          <Text style={styles.ctaText}>Launch App</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Your Space Shapes Your Energy</Text>
        <Text style={styles.heroSubtitle}>
          QiSpace uses AI-powered Feng Shui analysis to transform your room into a sanctuary of calm, clarity, and well-being.
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/(tabs)")}
          style={styles.ctaButton}
        >
          <Text style={styles.ctaText}>Start Your Feng Shui Journey</Text>
        </TouchableOpacity>
      </View>

      {/* Features Section */}
      <View style={styles.features}>
        <Text style={styles.featureTitle}>How QiSpace Works</Text>
        <View style={styles.featureGrid}>
          <View style={styles.featureCard}>
            <Text style={styles.featureCardTitle}>📸 Capture Your Room</Text>
            <Text style={styles.featureCardDesc}>
              Take a 360° panorama or simple photo of your space. Tell us the room type and your intention.
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureCardTitle}>🤖 AI Analysis</Text>
            <Text style={styles.featureCardDesc}>
              Our AI analyzes furniture placement, energy flow, and spatial harmony using Feng Shui principles.
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureCardTitle}>✨ Personalized Guidance</Text>
            <Text style={styles.featureCardDesc}>
              Get actionable recommendations: what to move, remove, replace, or include for optimal Chi flow.
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureCardTitle}>📊 Track Your Progress</Text>
            <Text style={styles.featureCardDesc}>
              Monitor your Chi Score and see how your space improves over time as you implement changes.
            </Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Feng Shui is the ancient art of arranging your personal space to support calm, clarity, and well-being.
        </Text>
        <Text style={styles.footerText}>
          © 2026 QiSpace. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}
