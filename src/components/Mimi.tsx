import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

export type Mood = 'happy' | 'cheer' | 'listen';

const MOUTH: Record<Mood, string> = {
  happy: 'M27 43c3 3 7 3 10 0',
  cheer: 'M25 41c2 7 12 7 14 0z',
  listen: 'M29 44c2 1 4 1 6 0',
};

// Mimi, the mascot who leads the lesson. `moving` makes it bob gently, on pages that wait for you.
export function Mimi({ size = 64, mood = 'happy', moving }: { size?: number; mood?: Mood; moving?: boolean }) {
  const bob = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!moving) return;
    const step = (toValue: number) => Animated.timing(bob, { toValue, duration: mood === 'cheer' ? 320 : 1100, easing: Easing.inOut(Easing.quad), useNativeDriver: true });
    const loop = Animated.loop(Animated.sequence([step(1), step(0)]), mood === 'cheer' ? { iterations: 4 } : undefined);
    loop.start();
    return () => loop.stop();
  }, [moving, mood, bob]);
  return (
    <Animated.View style={{ width: size, height: size, transform: [{ translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.08] }) }] }}>
      <Svg width={size} height={size} viewBox="0 0 64 64" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Path d="M8 40c0-16 10-28 24-28s24 12 24 28c0 8-6 12-12 12H20C13 52 8 48 8 40z" fill="#FF8DC2" />
        <Circle cx={24} cy={34} r={5} fill="#FFFFFF" />
        <Circle cx={40} cy={34} r={5} fill="#FFFFFF" />
        <Circle cx={25} cy={35} r={2.5} fill="#2A2350" />
        <Circle cx={41} cy={35} r={2.5} fill="#2A2350" />
        <Path d={MOUTH[mood]} stroke="#2A2350" strokeWidth={2.5} fill={mood === 'cheer' ? '#2A2350' : 'none'} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx={17} cy={42} r={3} fill="#FF5FA8" opacity={0.6} />
        <Circle cx={47} cy={42} r={3} fill="#FF5FA8" opacity={0.6} />
        <Path d="M22 14c2-6 8-8 10-4" stroke="#2A2350" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      </Svg>
    </Animated.View>
  );
}
