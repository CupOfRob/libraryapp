import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, FlatList,
  TouchableOpacity, StyleSheet, ActivityIndicator
} from 'react-native';
import { booksApi }    from '../api/booksApi';
import { useDebounce } from '../hooks/useDebounce';

export default function SearchScreen({ route, navigation }) {
  const [query,   setQuery]   = useState(route.params?.query ?? '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched,setSearched]= useState(false);
  const debounced = useDebounce(query, 300);

  useEffect(() => {
    if (!debounced.trim()) { setResults([]); setSearched(false); return; }
    setLoading(true);
    booksApi.list({ search: debounced })
      .then(res => { setResults(res.data ?? res); setSearched(true); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [debounced]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Search Results</Text>
        <Text style={styles.more}>···</Text>
      </View>

      <View style={styles.searchRow}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search books..."
          placeholderTextColor="#9ca3af"
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
      </View>

      {searched && (
        <View style={styles.resultHeader}>
          <Text style={styles.resultCount}>FOUND {results.length} RESULTS</Text>
          <TouchableOpacity onPress={() => { setQuery(''); setResults([]); setSearched(false); }}>
            <Text style={styles.clearAll}>Clear all</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading
        ? <ActivityIndicator style={{ marginTop: 40 }} color="#3B82F6" />
        : (
          <FlatList
            data={results}
            keyExtractor={item => String(item.id)}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.card}
                onPress={() => navigation.navigate('BookDetail', { id: item.id })}>
                <View style={styles.coverBox}>
                  <Text style={styles.coverIcon}>📖</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.author}>{item.author?.name}</Text>
                  <View style={styles.meta}>
                    <View style={[styles.badge, item.status === 'available' ? styles.badgeGreen : styles.badgeAmber]}>
                      <Text style={[styles.badgeText, item.status === 'available' ? styles.badgeTextGreen : styles.badgeTextAmber]}>
                        {item.status === 'available' ? 'Available' : 'Borrowed'}
                      </Text>
                    </View>
                    {item.year_published ? <Text style={styles.year}>· {item.year_published}</Text> : null}
                  </View>
                </View>
                <View style={styles.actions}>
                  <Text style={styles.actionIcon}>👁</Text>
                  <Text style={styles.actionIcon}>✏️</Text>
                </View>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              searched
                ? <Text style={styles.empty}>No books matched your search.</Text>
                : null
            }
            ListFooterComponent={
              searched && results.length > 0
                ? <Text style={styles.endText}>End of matching records</Text>
                : null
            }
          />
        )
      }
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:       { flex: 1, backgroundColor: '#fff' },
  topBar:        { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  back:          { fontSize: 28, color: '#111827', marginRight: 8 },
  topTitle:      { flex: 1, fontSize: 18, fontWeight: '700', color: '#111827' },
  more:          { fontSize: 18, color: '#9ca3af' },
  searchRow:     { flexDirection: 'row', alignItems: 'center', margin: 16, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, paddingHorizontal: 14, backgroundColor: '#f9fafb' },
  searchIcon:    { fontSize: 16, marginRight: 8 },
  searchInput:   { flex: 1, paddingVertical: 12, fontSize: 14, color: '#111827' },
  resultHeader:  { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginBottom: 8 },
  resultCount:   { fontSize: 11, fontWeight: '700', color: '#9ca3af', letterSpacing: 1 },
  clearAll:      { fontSize: 13, color: '#3B82F6', fontWeight: '600' },
  list:          { paddingHorizontal: 16, paddingBottom: 100 },
  card:          { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 14, padding: 14, marginBottom: 10, gap: 12 },
  coverBox:      { width: 52, height: 68, backgroundColor: '#f3f4f6', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  coverIcon:     { fontSize: 28 },
  info:          { flex: 1 },
  bookTitle:     { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 2 },
  author:        { fontSize: 12, color: '#6b7280', marginBottom: 6 },
  meta:          { flexDirection: 'row', alignItems: 'center', gap: 6 },
  badge:         { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeGreen:    { backgroundColor: '#D1FAE5' },
  badgeAmber:    { backgroundColor: '#FEF3C7' },
  badgeText:     { fontSize: 11, fontWeight: '600' },
  badgeTextGreen:{ color: '#065F46' },
  badgeTextAmber:{ color: '#92400E' },
  year:          { fontSize: 12, color: '#9ca3af' },
  actions:       { gap: 10 },
  actionIcon:    { fontSize: 18 },
  empty:         { textAlign: 'center', color: '#9ca3af', marginTop: 60, fontSize: 14 },
  endText:       { textAlign: 'center', color: '#9ca3af', fontSize: 13, fontStyle: 'italic', marginVertical: 20 },
});