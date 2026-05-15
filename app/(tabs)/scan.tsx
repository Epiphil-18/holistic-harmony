import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { ROOM_TYPES, INTENTIONS, type RoomType, type Intention } from "@/lib/feng-shui-data";
import { trpc } from "@/lib/trpc";

const ROOM_EMOJIS: Record<RoomType, string> = {
  living: "🛋️",
  bedroom: "🛏️",
  kitchen: "🍳",
  office: "💼",
  other: "🏠",
};

const INTENTION_EMOJIS: Record<Intention, string> = {
  calm: "🧘",
  focus: "🎯",
  abundance: "💰",
  connection: "🤝",
};

export default function ScanScreen() {
  const colors = useColors();
  const router = useRouter();
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [selectedIntention, setSelectedIntention] = useState<Intention | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeMutation = trpc.fengShui.analyzeRoom.useMutation({
    onSuccess: (result) => {
      setIsAnalyzing(false);
      // Navigate to guidance player with the analysis result
      router.push({
        pathname: "/guidance-player",
        params: {
          roomId: `ai-${Date.now()}`,
          analysis: JSON.stringify(result),
        },
      });
    },
    onError: (error) => {
      setIsAnalyzing(false);
      Alert.alert("Analysis Failed", error.message || "Could not analyze the room. Please try again.");
    },
  });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Camera access is needed to take photos.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || !selectedRoom || !selectedIntention) {
      Alert.alert("Missing Info", "Please select a room type, intention, and upload a photo.");
      return;
    }

    setIsAnalyzing(true);
    // In a real app, you'd upload the image first and get a URL
    // For now, we'll use the local URI (this won't work in production)
    // TODO: Implement image upload to S3 first
    try {
      await analyzeMutation.mutateAsync({
        imageUrl: selectedImage, // This should be an S3 URL in production
        roomType: selectedRoom,
        intention: selectedIntention,
      });
    } catch (error) {
      console.error("Analysis error:", error);
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background">
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>
            Scan Your Room
          </Text>
          <Text style={[styles.headerSub, { color: colors.muted }]}>
            Upload a photo and we'll analyze the Feng Shui
          </Text>
        </View>

        {/* Image Picker */}
        <View style={[styles.imageCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {selectedImage ? (
            <>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} />
              <TouchableOpacity
                style={[styles.changeBtn, { backgroundColor: colors.primary }]}
                onPress={pickImage}
                activeOpacity={0.85}
              >
                <Text style={[styles.changeBtnText, { color: colors.background }]}>
                  Change Photo
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.uploadEmoji}>📸</Text>
              <Text style={[styles.uploadTitle, { color: colors.foreground }]}>
                No photo selected
              </Text>
              <Text style={[styles.uploadSub, { color: colors.muted }]}>
                Take a photo or choose from your library
              </Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: colors.primary }]}
                  onPress={takePhoto}
                  activeOpacity={0.85}
                >
                  <Text style={styles.actionBtnText}>📷 Take Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}
                  onPress={pickImage}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.actionBtnText, { color: colors.foreground }]}>
                    🖼️ Choose Photo
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>

        {/* Room Type Selection */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Room Type</Text>
        <View style={styles.optionsGrid}>
          {ROOM_TYPES.map((room) => (
            <TouchableOpacity
              key={room.id}
              style={[
                styles.optionCard,
                {
                  backgroundColor:
                    selectedRoom === room.id ? colors.primary : colors.surface,
                  borderColor:
                    selectedRoom === room.id ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedRoom(room.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.optionEmoji}>{ROOM_EMOJIS[room.id]}</Text>
              <Text
                style={[
                  styles.optionLabel,
                  {
                    color:
                      selectedRoom === room.id ? colors.background : colors.foreground,
                  },
                ]}
              >
                {room.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Intention Selection */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          Your Intention
        </Text>
        <View style={styles.optionsGrid}>
          {INTENTIONS.map((intent) => (
            <TouchableOpacity
              key={intent.id}
              style={[
                styles.optionCard,
                {
                  backgroundColor:
                    selectedIntention === intent.id ? colors.primary : colors.surface,
                  borderColor:
                    selectedIntention === intent.id ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedIntention(intent.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.optionEmoji}>{INTENTION_EMOJIS[intent.id]}</Text>
              <Text
                style={[
                  styles.optionLabel,
                  {
                    color:
                      selectedIntention === intent.id
                        ? colors.background
                        : colors.foreground,
                  },
                ]}
              >
                {intent.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Analyze Button */}
        <TouchableOpacity
          style={[
            styles.analyzeBtn,
            {
              backgroundColor:
                selectedImage && selectedRoom && selectedIntention
                  ? colors.primary
                  : colors.border,
            },
          ]}
          onPress={handleAnalyze}
          disabled={isAnalyzing || !selectedImage || !selectedRoom || !selectedIntention}
          activeOpacity={0.85}
        >
          {isAnalyzing ? (
            <ActivityIndicator color={colors.background} />
          ) : (
            <Text style={[styles.analyzeBtnText, { color: colors.background }]}>
              ✨ Analyze Room with AI
            </Text>
          )}
        </TouchableOpacity>

        {/* Info Box */}
        <View style={[styles.infoBox, { backgroundColor: "#BFD0C122", borderColor: "#BFD0C144" }]}>
          <Text style={[styles.infoLabel, { color: colors.muted }]}>💡 How it works</Text>
          <Text style={[styles.infoText, { color: colors.foreground }]}>
            Our AI analyzes your room photo to identify Feng Shui opportunities. We'll provide personalized recommendations to improve the flow of Chi in your space.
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
  headerTitle: { fontSize: 28, fontWeight: "700", letterSpacing: -0.5, marginBottom: 4 },
  headerSub: { fontSize: 14 },
  imageCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    marginBottom: 24,
    alignItems: "center",
    gap: 12,
  },
  previewImage: { width: "100%", height: 200, borderRadius: 16, marginBottom: 12 },
  changeBtn: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 50 },
  changeBtnText: { fontSize: 14, fontWeight: "700" },
  uploadEmoji: { fontSize: 48, marginBottom: 8 },
  uploadTitle: { fontSize: 18, fontWeight: "700" },
  uploadSub: { fontSize: 13, textAlign: "center" },
  buttonRow: { flexDirection: "row", gap: 10, marginTop: 12, width: "100%" },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 50,
    alignItems: "center",
  },
  actionBtnText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 24,
  },
  optionCard: {
    width: "48%",
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: "center",
    gap: 6,
  },
  optionEmoji: { fontSize: 28 },
  optionLabel: { fontSize: 13, fontWeight: "600" },
  analyzeBtn: {
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 20,
  },
  analyzeBtnText: { fontSize: 16, fontWeight: "700" },
  infoBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  infoLabel: { fontSize: 13, fontWeight: "600" },
  infoText: { fontSize: 13, lineHeight: 20 },
});
