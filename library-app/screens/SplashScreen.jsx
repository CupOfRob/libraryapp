import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

export default function SplashScreen() {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    }).start();
  }, []);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['20%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <View style={styles.iconBox}>
          <Text style={styles.iconText}>▣</Text>
        </View>
      </View>
      <Text style={styles.tagline}>Manage your library anytime, anywhere</Text>
      <View style={styles.progressContainer}>
        <Animated.View style={[styles.progressBar, { width }]} />
      </View>
      <Text style={styles.initText}>INITIALIZING LIBRARY...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:         { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  iconWrapper:       { marginBottom: 28 },
  iconBox:           { width: 100, height: 100, backgroundColor: '#3B82F6', borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  iconText:          { fontSize: 44, color: '#fff' },
  tagline:           { fontSize: 16, color: '#6b7280', textAlign: 'center', lineHeight: 24, marginBottom: 60 },
  progressContainer: { width: '100%', height: 4, backgroundColor: '#e5e7eb', borderRadius: 2, overflow: 'hidden', marginBottom: 12 },
  progressBar:       { height: 4, backgroundColor: '#3B82F6', borderRadius: 2 },
  initText:          { fontSize: 11, color: '#9ca3af', letterSpacing: 2 },
});