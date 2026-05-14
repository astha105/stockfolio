/**
 * screens/StockDetailScreen.tsx
 */

import React, { useMemo, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Svg, {
  Path,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';

import {
  colors,
  radii,
  spacing,
} from '../theme';

import type {
  Holding,
} from '../data';

import {
  Pill,
  SectionTitle,
  fmt,
  pctStr,
} from '../components';

// ─────────────────────────────────────────────────────────────
// RANGE TABS
// ─────────────────────────────────────────────────────────────

const RANGES = [
  '1D',
  '1W',
  '1M',
  '3M',
  '1Y',
] as const;

type Range =
  typeof RANGES[number];

// ─────────────────────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────────────────────

type Props = {
  holding: Holding;
  onBack: () => void;
};

// ─────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────

export default function StockDetailScreen({
  holding,
  onBack,
}: Props) {
  const [range, setRange] =
    useState<Range>('1M');

  const isPositive =
    holding.changePct >= 0;

  const chartColor = isPositive
    ? colors.gold
    : colors.red;

  const changeValue = useMemo(
    () =>
      (
        (holding.current *
          holding.changePct) /
        100
      ).toFixed(0),
    [
      holding.current,
      holding.changePct,
    ],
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
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.7}
            style={styles.backBtn}
          >
            <Text
              style={styles.backText}
            >
              ←
            </Text>
          </TouchableOpacity>

          <View
            style={styles.headerCenter}
          >
            <Text
              style={styles.ticker}
            >
              {holding.ticker}
            </Text>

            <Text
              style={styles.company}
            >
              {holding.name}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.starBtn}
          >
            <Text
              style={styles.star}
            >
              ☆
            </Text>
          </TouchableOpacity>
        </View>

        {/* Price Card */}
        <View style={styles.priceCard}>
          <Text
            style={styles.price}
          >
            {fmt(
              holding.current,
            )}
          </Text>

          <View
            style={styles.priceRow}
          >
            <Pill
              value={
                holding.changePct
              }
            />

            <Text
              style={
                styles.changeText
              }
            >
              ₹{changeValue} today
            </Text>
          </View>

          {/* Chart */}
          <View
            style={styles.chartWrap}
          >
            <DetailChart
              color={chartColor}
            />
          </View>

          {/* Range Tabs */}
          <View
            style={styles.rangeRow}
          >
            {RANGES.map(r => {
              const active =
                range === r;

              return (
                <TouchableOpacity
                  key={r}
                  style={[
                    styles.rangeBtn,
                    active &&
                      styles.rangeBtnActive,
                  ]}
                  onPress={() =>
                    setRange(r)
                  }
                  activeOpacity={
                    0.7
                  }
                >
                  <Text
                    style={[
                      styles.rangeText,
                      active &&
                        styles.rangeTextActive,
                    ]}
                  >
                    {r}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Info */}
        <View style={styles.section}>
          <SectionTitle>
            STOCK DETAILS
          </SectionTitle>

          <View
            style={styles.infoGrid}
          >
            <InfoBox
              label="MARKET CAP"
              value={
                holding.marketCap ??
                '₹1.2T'
              }
            />

            <InfoBox
              label="52W HIGH"
              value={
                holding.high52w ??
                '₹2,420'
              }
              valueColor={
                colors.green
              }
            />

            <InfoBox
              label="52W LOW"
              value={
                holding.low52w ??
                '₹1,180'
              }
              valueColor={
                colors.red
              }
            />

            <InfoBox
              label="PE RATIO"
              value="32.4"
            />

            <InfoBox
              label="DIV YIELD"
              value="1.8%"
            />

            <InfoBox
              label="SECTOR"
              value={
                holding.sector
              }
            />
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <SectionTitle>
            ABOUT
          </SectionTitle>

          <Text
            style={styles.about}
          >
            {
              holding.name
            } operates in the{' '}
            {
              holding.sector
            } sector and is one
            of the leading
            companies in its
            industry with strong
            long-term growth
            potential.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────
// DETAIL CHART
// ─────────────────────────────────────────────────────────────

function DetailChart({
  color,
}: {
  color: string;
}) {
  return (
    <Svg
      width="100%"
      height={220}
      viewBox="0 0 320 220"
      preserveAspectRatio="none"
    >
      <Defs>
        <LinearGradient
          id="grad"
          x1="0"
          x2="0"
          y1="0"
          y2="1"
        >
          <Stop
            offset="0%"
            stopColor={color}
            stopOpacity={0.35}
          />

          <Stop
            offset="100%"
            stopColor={color}
            stopOpacity={0}
          />
        </LinearGradient>
      </Defs>

      <Path
        d="M0,180 C30,170 50,150 80,130 C110,110 140,125 170,90 C200,60 230,65 260,45 C280,30 300,22 320,18"
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />

      <Path
        d="M0,180 C30,170 50,150 80,130 C110,110 140,125 170,90 C200,60 230,65 260,45 C280,30 300,22 320,18 L320,220 L0,220Z"
        fill="url(#grad)"
      />
    </Svg>
  );
}

// ─────────────────────────────────────────────────────────────
// INFO BOX
// ─────────────────────────────────────────────────────────────

function InfoBox({
  label,
  value,
  valueColor,
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <View style={styles.infoBox}>
      <Text
        style={styles.infoLabel}
      >
        {label}
      </Text>

      <Text
        style={[
          styles.infoValue,
          valueColor
            ? {
                color:
                  valueColor,
              }
            : null,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────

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

    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 18,
  },

  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,

    backgroundColor:
      colors.bgCard,

    borderWidth: 1,
    borderColor:
      colors.border,

    alignItems: 'center',
    justifyContent:
      'center',
  },

  backText: {
    color:
      colors.textPrimary,

    fontSize: 22,
    fontWeight: '600',
  },

  headerCenter: {
    alignItems: 'center',
  },

  ticker: {
    fontSize: 20,
    fontWeight: '700',
    color:
      colors.textPrimary,
  },

  company: {
    fontSize: 11,
    color:
      colors.textSecondary,
    marginTop: 2,
  },

  starBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,

    backgroundColor:
      colors.bgCard,

    borderWidth: 1,
    borderColor:
      colors.border,

    alignItems: 'center',
    justifyContent:
      'center',
  },

  star: {
    fontSize: 20,
    color: colors.gold,
  },

  priceCard: {
    marginHorizontal: 20,
    marginBottom: 18,

    backgroundColor:
      colors.bgCard,

    borderRadius: 28,

    borderWidth: 1,
    borderColor:
      colors.border,

    padding: 24,
  },

  price: {
    fontSize: 42,
    fontWeight: '700',

    color:
      colors.textPrimary,

    fontFamily:
      'Courier New',
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,

    marginTop: 10,
  },

  changeText: {
    fontSize: 13,
    color:
      colors.textSecondary,
  },

  chartWrap: {
    marginTop: 24,
  },

  rangeRow: {
    flexDirection: 'row',
    justifyContent:
      'space-between',

    marginTop: 18,
  },

  rangeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,

    borderRadius: 999,
  },

  rangeBtnActive: {
    backgroundColor:
      colors.gold,
  },

  rangeText: {
    fontSize: 12,
    fontWeight: '700',

    color:
      colors.textSecondary,
  },

  rangeTextActive: {
    color: '#000',
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 22,
  },

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  infoBox: {
    width: '48%',

    backgroundColor:
      colors.bgCard,

    borderWidth: 1,
    borderColor:
      colors.border,

    borderRadius: 18,

    padding: 16,
  },

  infoLabel: {
    fontSize: 10,
    fontWeight: '700',

    color:
      colors.textSecondary,

    letterSpacing: 0.8,
  },

  infoValue: {
    fontSize: 16,
    fontWeight: '700',

    color:
      colors.textPrimary,

    marginTop: 8,

    fontFamily:
      'Courier New',
  },

  about: {
    fontSize: 13,
    lineHeight: 22,

    color:
      colors.textSecondary,
  },
});