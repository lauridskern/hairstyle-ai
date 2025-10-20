import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { HAIRSTYLES } from '../constants/hairstyles';

const { width, height } = Dimensions.get('window');

const STICKER_SIZE = 60;
const CENTER_X = width / 2 - STICKER_SIZE / 2;
const CENTER_Y = height / 2 - STICKER_SIZE / 2;

interface StickerPosition {
  x: number;
  y: number;
}

// Calculate circular positions around the center
const getStickerPositions = (count: number): StickerPosition[] => {
  const radius = Math.min(width, height) * 0.35;
  const positions: StickerPosition[] = [];

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const x = CENTER_X + radius * Math.cos(angle);
    const y = CENTER_Y + radius * Math.sin(angle);
    positions.push({ x, y });
  }

  return positions;
};

const AnimatedSticker: React.FC<{
  emoji: string;
  targetPosition: StickerPosition;
  delay: number;
}> = ({ emoji, targetPosition, delay }) => {
  const translateX = useSharedValue(CENTER_X);
  const translateY = useSharedValue(CENTER_Y);
  const scale = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateX.value = withDelay(
      delay,
      withSpring(targetPosition.x, {
        damping: 10,
        stiffness: 100,
      })
    );
    translateY.value = withDelay(
      delay,
      withSpring(targetPosition.y, {
        damping: 10,
        stiffness: 100,
      })
    );
    scale.value = withDelay(
      delay,
      withSpring(1, {
        damping: 8,
        stiffness: 100,
      })
    );
    rotate.value = withDelay(
      delay,
      withSpring(360, {
        damping: 12,
        stiffness: 80,
      })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotate: `${rotate.value}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.sticker, animatedStyle]}>
      <Text style={styles.stickerEmoji}>{emoji}</Text>
    </Animated.View>
  );
};

export default function OnboardingScreen() {
  const router = useRouter();
  const buttonScale = useSharedValue(1);

  const displayStickers = HAIRSTYLES.slice(0, 8);
  const stickerPositions = getStickerPositions(displayStickers.length);

  const handleGetStarted = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/main');
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: buttonScale.value }],
    };
  });

  const handlePressIn = () => {
    buttonScale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    buttonScale.value = withSpring(1);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Animated Stickers */}
      {displayStickers.map((hairstyle, index) => (
        <AnimatedSticker
          key={hairstyle.id}
          emoji={hairstyle.emoji}
          targetPosition={stickerPositions[index]}
          delay={index * 100}
        />
      ))}

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Hairstyle AI</Text>
        <Text style={styles.subtitle}>Transform your look instantly</Text>
      </View>

      {/* Get Started Button */}
      <Animated.View style={[styles.buttonContainer, buttonAnimatedStyle]}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleGetStarted}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  sticker: {
    position: 'absolute',
    width: STICKER_SIZE,
    height: STICKER_SIZE,
    borderRadius: STICKER_SIZE / 2,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  stickerEmoji: {
    fontSize: 32,
  },
  titleContainer: {
    position: 'absolute',
    top: height * 0.15,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 80,
    left: 40,
    right: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
