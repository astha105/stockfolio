import React, {
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  colors,
  radii,
  spacing,
} from '../theme';

import {
  WATCHLIST,
} from '../data';

import {
  WatchRow,
} from '../components';

export default function WatchlistScreen() {
  const [query, setQuery] =
    useState('');

  const filtered = useMemo(
    () =>
      WATCHLIST.filter(
        w =>
          w.name
            .toLowerCase()
            .includes(
              query.toLowerCase(),
            ) ||
          w.ticker
            .toLowerCase()
            .includes(
              query.toLowerCase(),
            ) ||
          w.sector
            .toLowerCase()
            .includes(
              query.toLowerCase(),
            ),
      ),
    [query],
  );

  return (
    <SafeAreaView
      style={styles.safe}
    >
      <ScrollView
        style={styles.root}
        contentContainerStyle={
          styles.content
        }
        showsVerticalScrollIndicator={
          false
        }
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text
              style={
                styles.overline
              }
            >
              TRACKED STOCKS
            </Text>

            <Text style={styles.title}>
              Watchlist
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addBtn}
            activeOpacity={0.7}
          >
            <Text
              style={
                styles.addBtnText
              }
            >
              + Add
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View
          style={styles.searchWrap}
        >
          <Text
            style={styles.searchIcon}
          >
            🔍
          </Text>

          <TextInput
            style={
              styles.searchInput
            }
            placeholder="Search NSE / BSE stocks"
            placeholderTextColor={
              colors.textMuted
            }
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            autoCapitalize="characters"
          />

          {query.length > 0 && (
            <TouchableOpacity
              onPress={() =>
                setQuery('')
              }
              activeOpacity={0.7}
            >
              <Text
                style={
                  styles.clearBtn
                }
              >
                ✕
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Watchlist Card */}
        <View style={styles.card}>
          {filtered.length >
          0 ? (
            filtered.map(w => (
              <WatchRow
                key={w.ticker}
                item={w}
              />
            ))
          ) : (
            <View
              style={styles.empty}
            >
              <Text
                style={
                  styles.emptyIcon
                }
              >
                🔎
              </Text>

              <Text
                style={
                  styles.emptyText
                }
              >
                No results for "
                {query}"
              </Text>

              <Text
                style={
                  styles.emptySubText
                }
              >
                Try another stock
                or ticker
              </Text>
            </View>
          )}
        </View>

        {/* Footer */}
        {filtered.length >
          0 && (
          <Text
            style={
              styles.footerCount
            }
          >
            {filtered.length}{' '}
            stock
            {filtered.length > 1
              ? 's'
              : ''}{' '}
            in watchlist
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor:
      '#020617',
  },

  root: {
    flex: 1,
    backgroundColor:
      '#020617',
  },

  content: {
    paddingBottom: 120,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',

    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 18,
  },

  overline: {
    fontSize: 10,
    color:
      colors.textSecondary,

    letterSpacing: 1.2,
    fontWeight: '700',
  },

  title: {
    fontSize: 30,
    fontWeight: '700',

    color:
      colors.textPrimary,

    marginTop: 4,

    letterSpacing: -1,
  },

  addBtn: {
    backgroundColor:
      `${colors.gold}18`,

    borderWidth: 1,
    borderColor:
      `${colors.gold}35`,

    borderRadius: 999,

    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  addBtnText: {
    fontSize: 12,
    fontWeight: '700',

    color: colors.gold,

    letterSpacing: 0.3,
  },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 10,

    marginHorizontal: 20,
    marginBottom: 18,

    backgroundColor:
      colors.bgCard,

    borderWidth: 1,
    borderColor:
      colors.border,

    borderRadius: 22,

    paddingHorizontal: 16,
    paddingVertical: 6,

    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  searchIcon: {
    fontSize: 15,
  },

  searchInput: {
    flex: 1,
    height: 44,

    fontSize: 14,

    color:
      colors.textPrimary,
  },

  clearBtn: {
    fontSize: 13,

    color:
      colors.textSecondary,

    padding: 4,
  },

  card: {
    marginHorizontal: 20,

    backgroundColor:
      colors.bgCard,

    borderWidth: 1,
    borderColor:
      colors.border,

    borderRadius: 28,

    paddingHorizontal: 18,
    paddingVertical: 8,
  },

  empty: {
    alignItems: 'center',

    paddingVertical: 60,

    gap: 10,
  },

  emptyIcon: {
    fontSize: 34,
  },

  emptyText: {
    fontSize: 15,
    fontWeight: '600',

    color:
      colors.textSecondary,
  },

  emptySubText: {
    fontSize: 12,

    color:
      colors.textMuted,
  },

  footerCount: {
    textAlign: 'center',

    fontSize: 11,

    color:
      colors.textMuted,

    marginTop: 14,
  },
});