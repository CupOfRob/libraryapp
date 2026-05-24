import React, { useRef } from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';

export default function SearchBar({ value, onChangeText, placeholder }) {
  const inputRef = useRef(null);

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder={placeholder ?? 'Search books...'}
        placeholderTextColor="#9ca3af"
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        blurOnSubmit={false}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f3f4f6', borderRadius: 12, paddingHorizontal: 14, marginHorizontal: 16, marginVertical: 12 },
  icon:      { fontSize: 16, marginRight: 8 },
  input:     { flex: 1, paddingVertical: 12, fontSize: 14, color: '#111827' },
});