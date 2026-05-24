import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, TextInput
} from 'react-native';
import { useAuth }  from '../hooks/useAuth';
import { booksApi } from '../api/booksApi';

export default function DashboardScreen({ navigation }) {
  const { user, logout }      = useAuth();
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState('');

  useEffect(() => {
    booksApi.stats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const actions = [
    { label: 'Add New Book',    sub: 'Manually entry a new book to library', screen: 'AddBook',  icon: '➕' },
    { label: 'View Collection', sub: 'Browse and manage your book list',      screen: 'BookList', icon: '📖' },
    { label: 'Search Library',  sub: 'Find specific titles or authors',       screen: 'Search',   icon: '🔍' },
  ];

  return (

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchRow}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search books..."
            placeholderTextColor="#9ca3af"
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={() => navigation.navigate('Search', { query: search })}
          />
        </View>

        {/* Stats */}
        <Text style={styles.sectionLabel}>LIBRARY STATS</Text>
        {loading ? <ActivityIndicator color="#3B82F6" style={{ marginVertical: 16 }} /> : (
          <View>
            <View style={styles.totalCard}>
              <View>
                <Text style={styles.totalIcon}>|||</Text>
                <Text style={styles.totalLabel}>TOTAL COLLECTION</Text>
              </View>
              <Text style={styles.totalNumber}>{stats?.total ?? 0}</Text>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>🔖</Text>
                <Text style={styles.statNumber}>{stats?.available ?? 0}</Text>
                <Text style={styles.statLabel}>AVAILABLE</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>📖</Text>
                <Text style={styles.statNumber}>{stats?.borrowed ?? 0}</Text>
                <Text style={styles.statLabel}>BORROWED</Text>
              </View>
            </View>
          </View>
        )}

        {/* Quick actions */}
        <Text style={styles.sectionLabel}>QUICK ACTIONS</Text>
        {actions.map(a => (
          <TouchableOpacity key={a.screen} style={styles.actionCard}
            onPress={() => navigation.navigate(a.screen)}>
            <View style={styles.actionIconBox}>
              <Text style={styles.actionIcon}>{a.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionLabel}>{a.label}</Text>
              <Text style={styles.actionSub}>{a.sub}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
        
  );
}

const styles = StyleSheet.create({
  wrapper:        { flex: 1, backgroundColor: '#fff' },
  topBar:         { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  appIcon:        { width: 36, height: 36, backgroundColor: '#111827', borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  appIconText:    { color: '#fff', fontSize: 16 },
  topTitle:       { flex: 1, fontSize: 18, fontWeight: '700', color: '#111827' },
  logoutText:     { color: '#EF4444', fontSize: 13 },
  container:      { flex: 1, paddingHorizontal: 16 },
  searchRow:      { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f3f4f6', borderRadius: 12, paddingHorizontal: 14, marginVertical: 16 },
  searchIcon:     { fontSize: 16, marginRight: 8 },
  searchInput:    { flex: 1, paddingVertical: 12, fontSize: 14, color: '#111827' },
  sectionLabel:   { fontSize: 11, fontWeight: '700', color: '#9ca3af', letterSpacing: 1.5, marginBottom: 10 },
  totalCard:      { backgroundColor: '#EFF6FF', borderRadius: 14, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  totalIcon:      { fontSize: 18, color: '#3B82F6', fontWeight: '700' },
  totalLabel:     { fontSize: 11, color: '#3B82F6', fontWeight: '700', letterSpacing: 1, marginTop: 2 },
  totalNumber:    { fontSize: 32, fontWeight: '700', color: '#3B82F6' },
  statsRow:       { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard:       { flex: 1, backgroundColor: '#f9fafb', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  statIcon:       { fontSize: 20, marginBottom: 6 },
  statNumber:     { fontSize: 26, fontWeight: '700', color: '#111827' },
  statLabel:      { fontSize: 10, color: '#9ca3af', letterSpacing: 1, marginTop: 2 },
  actionCard:     { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 14, padding: 16, marginBottom: 10, gap: 14 },
  actionIconBox:  { width: 44, height: 44, backgroundColor: '#f3f4f6', borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  actionIcon:     { fontSize: 20 },
  actionLabel:    { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 2 },
  actionSub:      { fontSize: 12, color: '#6b7280' },
  arrow:          { fontSize: 18, color: '#9ca3af' },
});