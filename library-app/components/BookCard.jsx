import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BookCard({ book, onPress, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.coverBox} onPress={onPress}>
        <Text style={styles.coverText}>{book.title?.[0] ?? '?'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.info} onPress={onPress}>
        <Text style={styles.title} numberOfLines={1}>{book.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{book.author?.name}</Text>
        <View style={styles.metaRow}>
          <View style={[styles.badge, book.status === 'available' ? styles.badgeGreen : styles.badgeAmber]}>
            <Text style={[styles.badgeText, book.status === 'available' ? styles.badgeTextGreen : styles.badgeTextAmber]}>
              {book.status === 'available' ? 'Available' : 'Borrowed'}
            </Text>
          </View>
          {book.is_owner && (
            <View style={styles.ownerBadge}>
              <Text style={styles.ownerText}>Mine</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.actionBtn}>👁</Text>
        </TouchableOpacity>
        {book.is_owner && (
          <>
            <TouchableOpacity onPress={onEdit}>
              <Text style={styles.actionBtn}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onDelete}>
              <Text style={styles.deleteBtn}>🗑</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card:           { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 14, padding: 14, marginBottom: 10, gap: 12 },
  coverBox:       { width: 52, height: 68, backgroundColor: '#dbeafe', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  coverText:      { fontSize: 22, fontWeight: '700', color: '#3B82F6' },
  info:           { flex: 1 },
  title:          { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 2 },
  author:         { fontSize: 12, color: '#6b7280', marginBottom: 6 },
  badge:          { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeGreen:     { backgroundColor: '#D1FAE5' },
  badgeAmber:     { backgroundColor: '#FEF3C7' },
  badgeText:      { fontSize: 11, fontWeight: '600' },
  badgeTextGreen: { color: '#065F46' },
  badgeTextAmber: { color: '#92400E' },
  actions:        { gap: 10 },
  actionBtn:      { fontSize: 18 },
  deleteBtn:      { fontSize: 18 },
  metaRow:        { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  ownerBadge:     { backgroundColor: '#EFF6FF', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
ownerText:      { fontSize: 10, color: '#3B82F6', fontWeight: '700' },
});