import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import * as Camera from "expo-camera";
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
  const [cameraPermission, setCameraPermission] = useState<boolean | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const cameraRef = useRef<Camera.CameraView>(null);
  const [recordingVideo, setRecordingVideo] = useState(false);

  // Request camera permissions using the hook
  const [cameraPermissionStatus, requestCameraPermission] = Camera.useCameraPermissions();
  useEffect(() => {
    if (cameraPermissionStatus) {
      setCameraPermission(cameraPermissionStatus.granted);
    } else {
      requestCameraPermission();
    }
  }, [cameraPermissionStatus, requestCameraPermission]);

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
      Alert.alert("Analysis Error", error.message || "Failed to analyze room");
    },
  });

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleTakePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        skipProcessing: false,
      });
      setSelectedImage(photo.uri);
      setShowCamera(false);
    } catch (error) {
      Alert.alert("Camera Error", "Failed to capture photo");
    }
  };

  const handleRecordPanorama = async () => {
    if (!cameraRef.current) return;

    try {
      if (!recordingVideo) {
        setRecordingVideo(true);
        const video = await cameraRef.current.recordAsync({
          maxDuration: 10, // 10 second panorama video
        });
        setRecordingVideo(false);
        if (video?.uri) {
          setSelectedImage(video.uri);
          setShowCamera(false);
        }
      }
    } catch (error) {
      Alert.alert("Recording Error", "Failed to record panorama video");
      setRecordingVideo(false);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || !selectedRoom || !selectedIntention) {
      Alert.alert("Missing Info", "Please select room type, intention, and capture an image");
      return;
    }

    setIsAnalyzing(true);
    analyzeMutation.mutate({
      imageUrl: selectedImage,
      roomType: selectedRoom,
      intention: selectedIntention,
    });
  };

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
    header: {
      marginBottom: 8,
      gap: 4,
    },
    title: {
      fontSize: 28,
      fontWeight: "700",
      color: colors.foreground,
    },
    subtitle: {
      fontSize: 14,
      color: colors.muted,
    },
    section: {
      gap: 12,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.foreground,
    },
    optionGrid: {
      gap: 8,
    },
    optionButton: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 16,
      borderWidth: 2,
      borderColor: colors.border,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    optionButtonSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primary + "11",
    },
    optionEmoji: {
      fontSize: 24,
    },
    optionText: {
      flex: 1,
      fontSize: 14,
      fontWeight: "500",
      color: colors.foreground,
    },
    imagePreview: {
      width: "100%",
      height: 200,
      borderRadius: 12,
      backgroundColor: colors.surface,
      marginBottom: 16,
    },
    cameraContainer: {
      width: "100%",
      height: 300,
      borderRadius: 12,
      overflow: "hidden",
      marginBottom: 16,
      backgroundColor: colors.surface,
    },
    cameraControls: {
      flexDirection: "row",
      gap: 12,
      justifyContent: "center",
      marginTop: 16,
    },
    cameraButton: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: "center",
      flex: 1,
    },
    cameraButtonText: {
      color: colors.background,
      fontSize: 14,
      fontWeight: "600",
    },
    captureButtons: {
      gap: 12,
    },
    captureButton: {
      backgroundColor: colors.primary,
      paddingVertical: 14,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: "center",
      gap: 8,
    },
    captureButtonText: {
      color: colors.background,
      fontSize: 14,
      fontWeight: "600",
    },
    secondaryButton: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      paddingVertical: 14,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: "center",
    },
    secondaryButtonText: {
      color: colors.foreground,
      fontSize: 14,
      fontWeight: "600",
    },
    analyzeButton: {
      backgroundColor: colors.primary,
      paddingVertical: 16,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 8,
    },
    analyzeButtonText: {
      color: colors.background,
      fontSize: 16,
      fontWeight: "700",
    },
    loadingContainer: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 40,
      gap: 12,
    },
    loadingText: {
      fontSize: 14,
      color: colors.muted,
    },
  });

  // Show camera view
  if (showCamera && cameraPermission) {
    return (
      <ScreenContainer className="flex-1 bg-background">
        <View style={styles.container}>
          <Camera.CameraView
            ref={cameraRef}
            style={styles.cameraContainer}
            facing="back"
            ratio="16:9"
          />
          <View style={styles.cameraControls}>
            <TouchableOpacity
              style={[styles.cameraButton, { flex: 0.5 }]}
              onPress={() => setShowCamera(false)}
            >
              <Text style={styles.cameraButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.cameraButton, { flex: 1 }]}
              onPress={handleTakePhoto}
            >
              <Text style={styles.cameraButtonText}>📸 Take Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.cameraButton, { flex: 1 }]}
              onPress={handleRecordPanorama}
            >
              <Text style={styles.cameraButtonText}>
                {recordingVideo ? "⏹ Stop" : "🎥 Record 360"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Scan Your Room</Text>
            <Text style={styles.subtitle}>
              Capture a photo or 360 panorama for AI analysis
            </Text>
          </View>

          {/* Room Type Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>1. Room Type</Text>
            <View style={styles.optionGrid}>
              {ROOM_TYPES.map((room) => (
                <TouchableOpacity
                  key={room.id}
                  style={[
                    styles.optionButton,
                    selectedRoom === room.id && styles.optionButtonSelected,
                  ]}
                  onPress={() => setSelectedRoom(room.id)}
                >
                  <Text style={styles.optionEmoji}>{ROOM_EMOJIS[room.id]}</Text>
                  <Text style={styles.optionText}>{room.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Intention Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Your Intention</Text>
            <View style={styles.optionGrid}>
              {INTENTIONS.map((intention) => (
                <TouchableOpacity
                  key={intention.id}
                  style={[
                    styles.optionButton,
                    selectedIntention === intention.id && styles.optionButtonSelected,
                  ]}
                  onPress={() => setSelectedIntention(intention.id)}
                >
                  <Text style={styles.optionEmoji}>{INTENTION_EMOJIS[intention.id]}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.optionText}>{intention.label}</Text>
                    <Text style={{ fontSize: 12, color: colors.muted }}>
                      {intention.description}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Image Capture */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Capture Image</Text>

            {selectedImage && (
              <Image
                source={{ uri: selectedImage }}
                style={styles.imagePreview}
              />
            )}

            <View style={styles.captureButtons}>
              {cameraPermission === null ? (
                <Text style={{ color: colors.muted, textAlign: "center" }}>
                  Requesting camera permission...
                </Text>
              ) : cameraPermission === false ? (
                <Text style={{ color: colors.error, textAlign: "center" }}>
                  Camera permission denied. Please enable in settings.
                </Text>
              ) : (
                <>
                  <TouchableOpacity
                    style={styles.captureButton}
                    onPress={() => setShowCamera(true)}
                  >
                    <Text style={styles.captureButtonText}>
                      📷 Open Camera
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={handlePickImage}
                  >
                    <Text style={styles.secondaryButtonText}>
                      🖼️ Choose from Gallery
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>

          {/* Analyze Button */}
          {isAnalyzing ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.loadingText}>Analyzing your room...</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.analyzeButton}
              onPress={handleAnalyze}
              disabled={!selectedImage || !selectedRoom || !selectedIntention}
            >
              <Text style={styles.analyzeButtonText}>
                ✨ Analyze with AI
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
