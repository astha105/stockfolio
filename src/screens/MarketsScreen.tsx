import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  colors,
  radii,
  spacing,
} from '../theme';

import {
  INDICES,
  GAINERS,
  LOSERS,
  MOST_ACTIVE,
} from '../data';

import {
  SectionTitle,
  MoverRow,
} from '../components';

export default function MarketsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.root}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.overline}>
              MARKET OVERVIEW
            </Text>

            <Text style={styles.title}>
              Markets
            </Text>
          </View>

          <View style={styles.liveChip}>
            <View style={styles.liveDot} />

            <Text style={styles.liveText}>
              NSE · Live
            </Text>
          </View>
        </View>

        {/* Index Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={
            styles.indexRow
          }
        >
          {INDICES.map(idx => (
            <View
              key={idx.name}
              style={styles.indexCard}
            >
              <Text
                style={styles.indexName}
              >
                {idx.name}
              </Text>

              <Text
                style={styles.indexValue}
              >
                {idx.value}
              </Text>

              <Text
                style={[
                  styles.indexChg,
                  {
                    color:
                      idx.changePct >= 0
                        ? colors.green
                        : colors.red,
                  },
                ]}
              >
                {idx.changePct >= 0
                  ? '+'
                  : ''}
                {idx.changePct.toFixed(
                  2,
                )}
                %
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Top Gainers */}
        <View style={styles.sectionCard}>
          <SectionTitle>
            TOP GAINERS
          </SectionTitle>

          {GAINERS.map(g => (
            <MoverRow
              key={g.ticker}
              ticker={g.ticker}
              pct={g.pct}
              isGainer
            />
          ))}
        </View>

        {/* Top Losers */}
        <View style={styles.sectionCard}>
          <SectionTitle>
            TOP LOSERS
          </SectionTitle>

          {LOSERS.map(l => (
            <MoverRow
              key={l.ticker}
              ticker={l.ticker}
              pct={l.pct}
              isGainer={false}
            />
          ))}
        </View>

        {/* Most Active */}
        <View style={styles.sectionCard}>
          <SectionTitle>
            MOST ACTIVE
          </SectionTitle>

          {MOST_ACTIVE.map(m => (
            <MoverRow
              key={m.ticker}
              ticker={m.ticker}
              pct={m.pct}
              isVol
              label={`${m.pct}L vol`}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#020617',
  },

  root: {
    flex: 1,
    backgroundColor: '#020617',
  },

  content: {
    paddingBottom: 120,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 18,
  },

  overline: {
    fontSize: 10,
    color: colors.textSecondary,
    letterSpacing: 1.2,
    fontWeight: '700',
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
    letterSpacing: -1,
  },

  liveChip: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,

    backgroundColor:
      `${colors.green}18`,

    borderWidth: 1,
    borderColor:
      `${colors.green}25`,

    borderRadius: 999,

    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.green,
  },

  liveText: {
    fontSize: 11,
    color: colors.green,
    fontWeight: '700',
  },

  indexRow: {
    paddingHorizontal: 20,
    gap: 12,
    paddingBottom: 20,
  },

  indexCard: {
    width: 128,

    backgroundColor:
      colors.bgCard,

    borderRadius: 24,

    borderWidth: 1,
    borderColor: colors.border,

    paddingHorizontal: 18,
    paddingVertical: 16,

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  indexName: {
    fontSize: 10,
    color: colors.textSecondary,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  indexValue: {
    fontSize: 22,
    fontWeight: '700',

    color: colors.textPrimary,

    marginTop: 8,
    marginBottom: 6,

    fontFamily: 'Courier New',
  },

  indexChg: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'Courier New',
  },

  sectionCard: {
    marginHorizontal: 20,
    marginBottom: 18,

    backgroundColor:
      colors.bgCard,

    borderRadius: 24,

    borderWidth: 1,
    borderColor: colors.border,

    paddingHorizontal: 18,
    paddingVertical: 18,
  },
});