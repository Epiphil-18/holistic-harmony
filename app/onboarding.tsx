import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  StyleSheet,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    id: 1,
    emoji: "🏠",
    headline: "Your space shapes your energy",
    body: "Feng Shui is the ancient art of arranging your personal space to support calm, clarity, and well-being. QiSpace makes it simple, practical, and personal.",
    accent: "#BFD0C1",
  },
  {
    id: 2,
    emoji: "📷",
    headline: "Scan any room in 360°",
    body: "Use your camera to capture a room. QiSpace's AI reads the layout, furniture placement, and energy flow — then tells you exactly what to move, remove, replace, or include.",
    accent: "#D8A94F",
  },
  {
    id: 3,
    emoji: "🌿",
    headline: "Follow your personal Feng Shui plan",
    body: "Receive a step-by-step guidance plan tailored to your room and intentions. Each recommendation explains what to do and why it matters for your energy.",
    accent: "#4A8C6F",
  },
];

export default function OnboardingScreen() {
  const colors = useColors();
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      const next = currentSlide + 1;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
      setCurrentSlide(next);
    }
  };

  const handleBegin = async () => {
    await AsyncStorage.setItem("qispace_onboarded", "true");
    // Small delay to ensure AsyncStorage is synced before navigation
    setTimeout(() => {
      router.replace("/(tabs)");
    }, 100);
  };

  const handleScroll = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentSlide(idx);
  };

  const isLast = currentSlide === SLIDES.length - 1;

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]} containerClassName="bg-background">
      <View style={styles.container}>
        {/* Logo Header */}
        <View style={styles.header}>
          <Image
            source={require("@/assets/images/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={[styles.logoText, { color: colors.foreground }]}>QiSpace</Text>
        </View>

        {/* Slides */}
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          scrollEventThrottle={16}
          style={{ flex: 1 }}
        >
          {SLIDES.map((slide) => (
            <View key={slide.id} style={[styles.slide, { width }]}>
              <View style={[styles.emojiContainer, { backgroundColor: slide.accent + "33" }]}>
                <Text style={styles.emoji}>{slide.emoji}</Text>
              </View>
              <Text style={[styles.headline, { color: colors.foreground }]}>
                {slide.headline}
              </Text>
              <Text style={[styles.body, { color: colors.muted }]}>
                {slide.body}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === currentSlide ? colors.foreground : colors.border,
                  width: i === currentSlide ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        {/* CTA */}
        <View style={styles.footer}>
          {isLast ? (
            <TouchableOpacity
              style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
              onPress={handleBegin}
              activeOpacity={0.85}
            >
              <Text style={[styles.primaryBtnText, { color: colors.background }]}>
                Begin Your Space Journey
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.navRow}>
              <TouchableOpacity onPress={handleBegin} activeOpacity={0.6}>
                <Text style={[styles.skipText, { color: colors.muted }]}>Skip</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.nextBtn, { backgroundColor: colors.primary }]}
                onPress={handleNext}
                activeOpacity={0.85}
              >
                <Text style={[styles.nextBtnText, { color: colors.background }]}>Next →</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingBottom: 24 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 16,
    paddingBottom: 8,
    gap: 10,
  },
  logo: { width: 36, height: 36, borderRadius: 8 },
  logoText: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 24,
  },
  emojiContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 56 },
  headline: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  body: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 26,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    paddingVertical: 20,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  footer: { paddingHorizontal: 24, paddingBottom: 8 },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  skipText: { fontSize: 16, fontWeight: "500" },
  nextBtn: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 50,
  },
  nextBtnText: { fontSize: 16, fontWeight: "600" },
  primaryBtn: {
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: "center",
  },
  primaryBtnText: { fontSize: 17, fontWeight: "700", letterSpacing: 0.2 },
});
