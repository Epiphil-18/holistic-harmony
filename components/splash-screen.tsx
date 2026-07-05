import React, { useEffect, useState } from 'react';
import { View, Text, Animated, Dimensions } from 'react-native';
import { useColors } from '@/hooks/use-colors';

interface SplashScreenProps {
  onComplete?: () => void;
  duration?: number;
}

export function SplashScreen({ onComplete, duration = 3500 }: SplashScreenProps) {
  const colors = useColors();
  const [animationValues] = useState({
    circleScale: new Animated.Value(0),
    balanceSlide: new Animated.Value(-300),
    energySlide: new Animated.Value(-300),
    flowSlide: new Animated.Value(-300),
    balanceOpacity: new Animated.Value(0),
    energyOpacity: new Animated.Value(0),
    flowOpacity: new Animated.Value(0),
    fadeOut: new Animated.Value(1),
  });

  useEffect(() => {
    const sequence = [
      // Circle grows in
      Animated.timing(animationValues.circleScale, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      // Balance slides in
      Animated.parallel([
        Animated.timing(animationValues.balanceSlide, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(animationValues.balanceOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // Energy slides in
      Animated.parallel([
        Animated.timing(animationValues.energySlide, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(animationValues.energyOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // Flow slides in
      Animated.parallel([
        Animated.timing(animationValues.flowSlide, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(animationValues.flowOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // Hold for a moment
      Animated.delay(600),
      // Fade out
      Animated.timing(animationValues.fadeOut, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ];

    Animated.sequence(sequence).start(() => {
      onComplete?.();
    });
  }, []);

  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  return (
    <Animated.View
      style={{
        flex: 1,
        backgroundColor: '#f5f5f0',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: animationValues.fadeOut,
      }}
    >
      {/* Animated Circle */}
      <Animated.View
        style={{
          transform: [{ scale: animationValues.circleScale }],
          marginBottom: 40,
        }}
      >
        <View
          style={{
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: '#fff',
            borderWidth: 3,
            borderColor: '#F59E0B',
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 12,
            elevation: 8,
          }}
        >
          {/* Inner circle with gradient effect */}
          <View
            style={{
              width: 160,
              height: 160,
              borderRadius: 80,
              backgroundColor: '#f5f5f0',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                backgroundColor: '#0a7ea4',
                opacity: 0.1,
              }}
            />
          </View>
        </View>
      </Animated.View>

      {/* Text Container */}
      <View style={{ alignItems: 'center', gap: 8 }}>
        {/* Balance */}
        <Animated.View
          style={{
            transform: [{ translateX: animationValues.balanceSlide }],
            opacity: animationValues.balanceOpacity,
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: '600',
              color: '#0a7ea4',
              fontFamily: 'Lato',
              letterSpacing: 1,
            }}
          >
            Balance
          </Text>
        </Animated.View>

        {/* Energy */}
        <Animated.View
          style={{
            transform: [{ translateX: animationValues.energySlide }],
            opacity: animationValues.energyOpacity,
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: '600',
              color: '#0a7ea4',
              fontFamily: 'Lato',
              letterSpacing: 1,
            }}
          >
            Energy
          </Text>
        </Animated.View>

        {/* Flow */}
        <Animated.View
          style={{
            transform: [{ translateX: animationValues.flowSlide }],
            opacity: animationValues.flowOpacity,
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: '600',
              color: '#0a7ea4',
              fontFamily: 'Lato',
              letterSpacing: 1,
            }}
          >
            Flow
          </Text>
        </Animated.View>
      </View>

      {/* Logo at bottom */}
      <Animated.View
        style={{
          position: 'absolute',
          bottom: 60,
          opacity: animationValues.fadeOut,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            color: '#0a7ea4',
            fontWeight: '600',
            letterSpacing: 2,
            fontFamily: 'Lato',
          }}
        >
          HOLISTIC HARMONY
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
