/**
 * components/index.tsx
 * Shared primitive components used across screens.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';

import Svg, {
  Polyline,
  Path,
  Defs,
  LinearGradient,
  Stop,
  Circle,
} from 'react-native-svg';

import { colors, radii, spacing } from '../theme';
import type { Holding, WatchItem } from '../data';

// ─── Helpers ─────────────────────────────────────────────────────────────────

export const fmt = (n: number) =>
  n >= 100000
    ? `₹${(n / 100000).toFixed(2)}L`
    : `₹${n.toLocaleString('en-IN')}`;

export const pctColor = (v: number) =>
  v >= 0 ? colors.green : colors.red;

export const pctStr = (v: number) =>
  `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;

// ─── Pill ────────────────────────────────────────────────────────────────────

type PillProps = {
  value: number;
  style?: ViewStyle;
};

export const Pill = ({
  value,
  style,
}: PillProps) => (
  <View
    style={[
      styles.pill,
      {
        backgroundColor:
          value >= 0
            ? colors.greenBg
            : colors.redBg,
      },
      style,
    ]}
  >
    <Text
      style={[
        styles.pillText,
        { color: pctColor(value) },
      ]}
    >
      {pctStr(value)}
    </Text>
  </View>
);

// ─── StatBox ─────────────────────────────────────────────────────────────────

type StatBoxProps = {
  label: string;
  value: string;
  valueColor?: string;
  style?: ViewStyle;
};

export const StatBox = ({
  label,
  value,
  valueColor,
  style,
}: StatBoxProps) => (
  <View style={[styles.statBox, style]}>
    <Text style={styles.statLabel}>
      {label}
    </Text>

    <Text
      style={[
        styles.statValue,
        valueColor
          ? { color: valueColor }
          : null,
      ]}
    >
      {value}
    </Text>
  </View>
);

// ─── SectionTitle ────────────────────────────────────────────────────────────

export const SectionTitle = ({
  children,
  style,
}: {
  children: string;
  style?: TextStyle;
}) => (
  <Text style={[styles.sectionTitle, style]}>
    {children}
  </Text>
);

// ─── Sparkline ───────────────────────────────────────────────────────────────

type SparklineProps = {
  points: [number, number][];
  color: string;
  width?: number;
  height?: number;
};

export const Sparkline = ({
  points,
  color,
  width = 52,
  height = 26,
}: SparklineProps) => {
  const pts = points
    .map(([x, y]) => `${x},${y}`)
    .join(' ');

  return (
    <Svg width={width} height={height}>
      <Polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

// ─── Portfolio Chart ─────────────────────────────────────────────────────────

export const PortfolioChart = ({
  color = colors.gold,
}: {
  color?: string;
}) => (
  <Svg
    width="100%"
    height={80}
    viewBox="0 0 310 80"
    preserveAspectRatio="none"
  >
    <Defs>
      <LinearGradient
        id="pcg"
        x1="0"
        x2="0"
        y1="0"
        y2="1"
      >
        <Stop
          offset="0%"
          stopColor={color}
          stopOpacity={0.25}
        />

        <Stop
          offset="100%"
          stopColor={color}
          stopOpacity={0}
        />
      </LinearGradient>
    </Defs>

    <Path
      d="M0,65 C20,60 30,52 50,44 C70,36 80,50 100,40 C120,30 130,24 150,18 C170,12 180,24 200,14 C220,4 235,6 255,4 C275,2 290,2 310,0"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M0,65 C20,60 30,52 50,44 C70,36 80,50 100,40 C120,30 130,24 150,18 C170,12 180,24 200,14 C220,4 235,6 255,4 C275,2 290,2 310,0 L310,80 L0,80Z"
      fill="url(#pcg)"
    />

    <Circle
      cx={310}
      cy={0}
      r={4}
      fill={color}
    />
  </Svg>
);

// ─── DonutChart ──────────────────────────────────────────────────────────────

import { ALLOCATION } from '../data';

export const DonutChart = () => {
  const R = 32;
  const CX = 44;
  const CY = 44;

  const circumference =
    2 * Math.PI * R;

  let cumulativeOffset = 0;

  return (
    <Svg width={88} height={88}>
      {ALLOCATION.map(
        ({ pct, color }, i) => {
          const length =
            (pct / 100) *
            circumference;

          const dashOffset =
            -cumulativeOffset;

          cumulativeOffset += length;

          return (
            <Circle
              key={i}
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke={color}
              strokeWidth={12}
              strokeDasharray={`${length} ${
                circumference - length
              }`}
              strokeDashoffset={
                dashOffset
              }
              transform={`rotate(-90 ${CX} ${CY})`}
            />
          );
        },
      )}
    </Svg>
  );
};

// ─── HoldingRow ──────────────────────────────────────────────────────────────

type HoldingRowProps = {
  item: Holding;
  onPress: (item: Holding) => void;
};

export const HoldingRow = ({
  item,
  onPress,
}: HoldingRowProps) => (
  <TouchableOpacity
    style={styles.holdingRow}
    onPress={() => onPress(item)}
    activeOpacity={0.65}
  >
    <View
      style={[
        styles.logoBox,
        {
          backgroundColor:
            item.logoBg,
        },
      ]}
    >
      <Text
        style={[
          styles.logoText,
          {
            color: item.color,
          },
        ]}
      >
        {item.ticker}
      </Text>
    </View>

    <View style={styles.holdingInfo}>
      <Text style={styles.holdingName}>
        {item.name}
      </Text>

      <Text style={styles.holdingSub}>
        {item.shares} shares ·{' '}
        {item.sector}
      </Text>
    </View>

    <Sparkline
      points={item.sparkPoints}
      color={item.color}
    />

    <View style={styles.holdingRight}>
      <Text style={styles.holdingVal}>
        {fmt(item.current)}
      </Text>

      <Text
        style={[
          styles.holdingChg,
          {
            color: pctColor(
              item.changePct,
            ),
          },
        ]}
      >
        {pctStr(item.changePct)}
      </Text>
    </View>
  </TouchableOpacity>
);

// ─── WatchRow ────────────────────────────────────────────────────────────────

type WatchRowProps = {
  item: WatchItem;
};

export const WatchRow = ({
  item,
}: WatchRowProps) => (
  <TouchableOpacity
    style={styles.holdingRow}
    activeOpacity={0.65}
  >
    <View
      style={[
        styles.logoBox,
        {
          backgroundColor:
            item.logoBg,
        },
      ]}
    >
      <Text
        style={[
          styles.logoText,
          {
            color: item.color,
          },
        ]}
      >
        {item.ticker}
      </Text>
    </View>

    <View style={styles.holdingInfo}>
      <Text style={styles.holdingName}>
        {item.name}
      </Text>

      <Text style={styles.holdingSub}>
        {item.sector}
      </Text>
    </View>

    <Sparkline
      points={item.sparkPoints}
      color={item.color}
    />

    <View style={styles.holdingRight}>
      <Text style={styles.holdingVal}>
        ₹
        {item.ltp.toLocaleString(
          'en-IN',
        )}
      </Text>

      <Text
        style={[
          styles.holdingChg,
          {
            color: pctColor(
              item.changePct,
            ),
          },
        ]}
      >
        {pctStr(item.changePct)}
      </Text>
    </View>
  </TouchableOpacity>
);

// ─── MoverRow ────────────────────────────────────────────────────────────────

type MoverRowProps = {
  ticker: string;
  pct: number;
  isGainer?: boolean;
  isVol?: boolean;
  label?: string;
};

export const MoverRow = ({
  ticker,
  pct,
  isGainer = true,
  isVol = false,
  label,
}: MoverRowProps) => {
  const barColor = isVol
    ? colors.textSecondary
    : isGainer
    ? colors.green
    : colors.red;

  const textColor = barColor;

  const barWidth = `${Math.abs(
    pct,
  )}%` as any;

  return (
    <View style={styles.moverRow}>
      <Text style={styles.moverTicker}>
        {ticker}
      </Text>

      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            {
              width: barWidth,
              backgroundColor:
                barColor,
            },
          ]}
        />
      </View>

      <Text
        style={[
          styles.moverPct,
          { color: textColor },
        ]}
      >
        {label ??
          (isGainer ? '+' : '') +
            pct.toFixed(1) +
            '%'}
      </Text>
    </View>
  );
};

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radii.sm,
  },

  pillText: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'Courier New',
  },

  statBox: {
    flex: 1,

    backgroundColor: colors.bgCard,

    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radii.md,

    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  statLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    letterSpacing: 0.6,
    fontWeight: '600',
  },

  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
    fontFamily: 'Courier New',
  },

  sectionTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 1,
    marginBottom: 10,
  },

  holdingRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 10,

    paddingVertical: 11,

    borderBottomWidth: 1,
    borderBottomColor: '#0e1525',
  },

  logoBox: {
    width: 38,
    height: 38,
    borderRadius: 11,

    alignItems: 'center',
    justifyContent: 'center',

    flexShrink: 0,
  },

  logoText: {
    fontSize: 10,
    fontWeight: '700',
  },

  holdingInfo: {
    flex: 1,
  },

  holdingName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  holdingSub: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },

  holdingRight: {
    alignItems: 'flex-end',
    minWidth: 70,
  },

  holdingVal: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    fontFamily: 'Courier New',
  },

  holdingChg: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
    fontFamily: 'Courier New',
  },

  moverRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,

    paddingVertical: 9,

    borderBottomWidth: 1,
    borderBottomColor: '#0e1525',
  },

  moverTicker: {
    width: 72,
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  barTrack: {
    flex: 1,
    height: 4,

    backgroundColor: colors.border,

    borderRadius: 2,

    overflow: 'hidden',
  },

  barFill: {
    height: '100%',
    borderRadius: 2,
  },

  moverPct: {
    width: 50,
    textAlign: 'right',

    fontSize: 11,
    fontWeight: '700',

    fontFamily: 'Courier New',
  },
});