import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

export default function SkeletonLoader() {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1,   duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      {[1, 2, 3, 4, 5].map(i => (
        <View key={i} style={styles.card}>
          <View style={styles.cover} />
          <View style={styles.lines}>
            <View style={styles.line1} />
            <View style={styles.line2} />
            <View style={styles.line3} />
          </View>
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  card:      { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12, borderWidth: 1, borderColor: '#f3f4f6', borderRadius: 14, padding: 14 },
  cover:     { width: 52, height: 68, backgroundColor: '#e5e7eb', borderRadius: 8 },
  lines:     { flex: 1, gap: 8 },
  line1:     { height: 14, backgroundColor: '#e5e7eb', borderRadius: 6, width: '70%' },
  line2:     { height: 11, backgroundColor: '#e5e7eb', borderRadius: 6, width: '50%' },
  line3:     { height: 11, backgroundColor: '#e5e7eb', borderRadius: 6, width: '30%' },
});