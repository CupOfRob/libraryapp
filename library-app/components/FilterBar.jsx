import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const STATUSES = [
  { label: 'All',       value: '' },
  { label: 'Available', value: 'available' },
  { label: 'Borrowed',  value: 'borrowed' },
  { label: 'Reserved',  value: 'reserved' },
];

export default function FilterBar({ filters, onChange }) {
  return (
    <View style={styles.wrapper}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {STATUSES.map(s => (
          <TouchableOpacity
            key={s.value}
            style={[styles.chip, filters.status === s.value && styles.chipActive]}
            onPress={() => onChange({ ...filters, status: s.value })}
          >
            <Text style={[styles.chipText, filters.status === s.value && styles.chipTextActive]}>
              {s.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:       { paddingHorizontal: 16, marginBottom: 8 },
  row:           { gap: 8, paddingVertical: 4 },
  chip:          { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#f9fafb' },
  chipActive:    { backgroundColor: '#3B82F6', borderColor: '#3B82F6' },
  chipText:      { fontSize: 13, color: '#6b7280', fontWeight: '500' },
  chipTextActive:{ color: '#fff', fontWeight: '700' },
});