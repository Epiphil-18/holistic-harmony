import React, { useEffect } from "react";
import { View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from "react-native-reanimated";

interface AnimatedSplashScreenProps {
  onComplete: () => void;
}

export function AnimatedSplashScreen({ onComplete }: AnimatedSplashScreenProps) {
  // Shared values for animations
  const circleScale = useSharedValue(0);
  const balanceOpacity = useSharedValue(0);
  const balanceTranslateX = useSharedValue(-100);
  const energyOpacity = useSharedValue(0);
  const energyTranslateX = useSharedValue(-100);
  const flowOpacity = useSharedValue(0);
  const flowTranslateX = useSharedValue(-100);
  const logoOpacity = useSharedValue(0);
  const containerOpacity = useSharedValue(1);

  // Animated styles
  const circleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: circleScale.value }],
  }));

  const balanceAnimatedStyle = useAnimatedStyle(() => ({
    opacity: balanceOpacity.value,
    transform: [{ translateX: balanceTranslateX.value }],
  }));

  const energyAnimatedStyle = useAnimatedStyle(() => ({
    opacity: energyOpacity.value,
    transform: [{ translateX: energyTranslateX.value }],
  }));

  const flowAnimatedStyle = useAnimatedStyle(() => ({
    opacity: flowOpacity.value,
    transform: [{ translateX: flowTranslateX.value }],
  }));

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
  }));

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  useEffect(() => {
    // Circle grows in (0-0.8s)
    circleScale.value = withTiming(1, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });

    // Balance slides in (0.8-1.4s)
    setTimeout(() => {
      balanceOpacity.value = withTiming(1, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      });
      balanceTranslateX.value = withTiming(0, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      });
    }, 800);

    // Energy slides in (1.4-2s)
    setTimeout(() => {
      energyOpacity.value = withTiming(1, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      });
      energyTranslateX.value = withTiming(0, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      });
    }, 1400);

    // Flow slides in (2-2.6s)
    setTimeout(() => {
      flowOpacity.value = withTiming(1, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      });
      flowTranslateX.value = withTiming(0, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      });
    }, 2000);

    // Logo fades in (2.6-3.1s)
    setTimeout(() => {
      logoOpacity.value = withTiming(1, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      });
    }, 2600);

    // Fade out entire screen (3.1-3.5s)
    setTimeout(() => {
      containerOpacity.value = withTiming(0, {
        duration: 400,
        easing: Easing.out(Easing.cubic),
      });
    }, 3100);

    // Complete animation
    setTimeout(() => {
      runOnJS(onComplete)();
    }, 3500);
  }, []);

  return (
    <Animated.View
      style={[
        {
          flex: 1,
          backgroundColor: "#f5f5f0",
          justifyContent: "center",
          alignItems: "center",
        },
        containerAnimatedStyle,
      ]}
    >
      {/* Golden Circle */}
      <Animated.View
        style={[
          {
            width: 200,
            height: 200,
            borderRadius: 100,
            borderWidth: 3,
            borderColor: "#F59E0B",
            justifyContent: "center",
            alignItems: "center",
            shadowColor: "#F59E0B",
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.4,
            shadowRadius: 20,
            elevation: 10,
          },
          circleAnimatedStyle,
        ]}
      >
        {/* Text Container */}
        <View style={{ alignItems: "center", gap: 8 }}>
          {/* Balance */}
          <Animated.View style={balanceAnimatedStyle}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "600",
                color: "#0a7ea4",
                letterSpacing: 1,
              }}
            >
              Balance
            </Text>
          </Animated.View>

          {/* Energy */}
          <Animated.View style={energyAnimatedStyle}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "600",
                color: "#0a7ea4",
                letterSpacing: 1,
              }}
            >
              Energy
            </Text>
          </Animated.View>

          {/* Flow */}
          <Animated.View style={flowAnimatedStyle}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "600",
                color: "#0a7ea4",
                letterSpacing: 1,
              }}
            >
              Flow
            </Text>
          </Animated.View>
        </View>
      </Animated.View>

      {/* Logo at Bottom */}
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: 60,
            alignItems: "center",
          },
          logoAnimatedStyle,
        ]}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: "#0a7ea4",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Holistic Harmony
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
