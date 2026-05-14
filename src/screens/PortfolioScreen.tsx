import React, {
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  colors,
} from '../theme';

import {
  HOLDINGS,
  ALLOCATION,
} from '../data';

import type {
  Holding,
} from '../data';

import {
  Pill,
  StatBox,
  SectionTitle,
  PortfolioChart,
  DonutChart,
  HoldingRow,
} from '../components';

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────

type Props = {
  onSelectHolding?: (
    h: Holding,
  ) => void;
};

// ─────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────

export default function PortfolioScreen({
  onSelectHolding,
}: Props) {
  // ─── STATES ──────────────────────────────────────────────

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  const [
    selectedFilter,
    setSelectedFilter,
  ] = useState<
    'ALL' | 'GAINERS' | 'LOSERS'
  >('ALL');

  const [
    portfolioValue,
    setPortfolioValue,
  ] = useState(4287340);

  const [
    todayPnL,
    setTodayPnL,
  ] = useState(134516);

  // ─── FILTERED HOLDINGS ─────────────────────────────────

  const filteredHoldings =
    useMemo(() => {
      if (
        selectedFilter ===
        'GAINERS'
      ) {
        return HOLDINGS.filter(
          h => h.changePct > 0,
        );
      }

      if (
        selectedFilter ===
        'LOSERS'
      ) {
        return HOLDINGS.filter(
          h => h.changePct < 0,
        );
      }

      return HOLDINGS;
    }, [selectedFilter]);

  // ─── REFRESH ───────────────────────────────────────────

  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setPortfolioValue(
        prev =>
          prev +
          Math.floor(
            Math.random() *
              10000,
          ),
      );

      setTodayPnL(
        prev =>
          prev +
          Math.floor(
            Math.random() *
              2000,
          ),
      );

      setRefreshing(false);

      Alert.alert(
        'Portfolio Updated',
        'Latest market data synced',
      );
    }, 1500);
  };

  // ───────────────────────────────────────────────────────

  return (
    <SafeAreaView
      style={styles.safe}
      edges={['top', 'left', 'right']}
    >
      <ScrollView
        style={styles.root}
        contentContainerStyle={
          styles.content
        }
        showsVerticalScrollIndicator={
          false
        }
        refreshControl={
          <RefreshControl
            refreshing={
              refreshing
            }
            onRefresh={onRefresh}
            tintColor={
              colors.gold
            }
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text
              style={
                styles.greeting
              }
            >
              GOOD MORNING,
            </Text>

            <Text
              style={
                styles.userName
              }
            >
              Astha{' '}
              <Text
                style={{
                  color:
                    colors.gold,
                }}
              >
                ↗
              </Text>
            </Text>
          </View>

          <TouchableOpacity
            style={styles.bellBtn}
            activeOpacity={0.7}
            onPress={() =>
              Alert.alert(
                'Notifications',
                'No new alerts',
              )
            }
          >
            <Text
              style={{
                fontSize: 18,
              }}
            >
              🔔
            </Text>

            <View
              style={
                styles.alertDot
              }
            />
          </TouchableOpacity>
        </View>

        {/* Portfolio Card */}
        <View style={styles.card}>
          <Text
            style={
              styles.pvLabel
            }
          >
            TOTAL PORTFOLIO VALUE
          </Text>

          <Text
            style={
              styles.pvValue
            }
          >
            ₹
            {portfolioValue.toLocaleString(
              'en-IN',
            )}
          </Text>

          <View
            style={styles.pvRow}
          >
            <Pill value={3.24} />

            <Text
              style={
                styles.pvSub
              }
            >
              +₹
              {todayPnL.toLocaleString(
                'en-IN',
              )}{' '}
              today
            </Text>
          </View>

          {/* Filters */}
          <View
            style={
              styles.filterRow
            }
          >
            {[
              'ALL',
              'GAINERS',
              'LOSERS',
            ].map(filter => {
              const active =
                selectedFilter ===
                filter;

              return (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterBtn,
                    active &&
                      styles.filterBtnActive,
                  ]}
                  activeOpacity={
                    0.7
                  }
                  onPress={() =>
                    setSelectedFilter(
                      filter as any,
                    )
                  }
                >
                  <Text
                    style={[
                      styles.filterText,
                      active &&
                        styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Chart */}
          <View
            style={
              styles.chartWrap
            }
          >
            <PortfolioChart />

            <View
              style={
                styles.chartLabels
              }
            >
              {[
                'Nov',
                'Jan',
                'Mar',
                'May',
              ].map(label => (
                <Text
                  key={label}
                  style={
                    styles.chartLabel
                  }
                >
                  {label}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* Stats */}
        <View
          style={styles.statsRow}
        >
          <StatBox
            label="INVESTED"
            value="₹38.5L"
          />

          <StatBox
            label="RETURNS"
            value="+11.4%"
            valueColor={
              colors.green
            }
          />

          <StatBox
            label="XIRR"
            value="18.2%"
            valueColor={
              colors.gold
            }
          />
        </View>

        {/* Sector Allocation */}
        <View
          style={
            styles.donutCard
          }
        >
          <SectionTitle>
            SECTOR ALLOCATION
          </SectionTitle>

          <View
            style={
              styles.donutRow
            }
          >
            <DonutChart />

            <View
              style={
                styles.legend
              }
            >
              {ALLOCATION.map(
                ({
                  label,
                  pct,
                  color,
                }) => (
                  <View
                    key={label}
                    style={
                      styles.legendItem
                    }
                  >
                    <View
                      style={[
                        styles.legendDot,
                        {
                          backgroundColor:
                            color,
                        },
                      ]}
                    />

                    <Text
                      style={
                        styles.legendName
                      }
                    >
                      {label}
                    </Text>

                    <Text
                      style={
                        styles.legendPct
                      }
                    >
                      {pct}%
                    </Text>
                  </View>
                ),
              )}
            </View>
          </View>
        </View>

        {/* Holdings */}
        <View
          style={
            styles.section
          }
        >
          <SectionTitle>
            HOLDINGS
          </SectionTitle>

          {filteredHoldings.map(
            h => (
              <HoldingRow
                key={h.ticker}
                item={h}
                onPress={
                  onSelectHolding
                    ? onSelectHolding
                    : holding =>
                        Alert.alert(
                          holding.name,
                          `${holding.ticker} selected`,
                        )
                }
              />
            ),
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────

const styles =
  StyleSheet.create({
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
      justifyContent:
        'space-between',

      alignItems: 'center',

      paddingHorizontal: 22,
      paddingTop: 20,
      paddingBottom: 18,
    },

    greeting: {
      fontSize: 11,
      color:
        colors.textSecondary,

      fontWeight: '600',

      letterSpacing: 1.2,
    },

    userName: {
      fontSize: 28,
      fontWeight: '700',

      color:
        colors.textPrimary,

      marginTop: 4,

      letterSpacing: -0.8,
    },

    bellBtn: {
      width: 44,
      height: 44,

      borderRadius: 14,

      backgroundColor:
        colors.bgElevated,

      borderWidth: 1,
      borderColor:
        colors.border,

      alignItems: 'center',
      justifyContent:
        'center',

      position: 'relative',
    },

    alertDot: {
      position: 'absolute',

      top: 6,
      right: 6,

      width: 8,
      height: 8,

      borderRadius: 4,

      backgroundColor:
        colors.red,

      borderWidth: 1.5,
      borderColor:
        colors.bg,
    },

    card: {
      marginHorizontal: 20,
      marginBottom: 18,

      backgroundColor:
        colors.bgElevated,

      borderRadius: 28,

      borderWidth: 1,
      borderColor:
        colors.border,

      padding: 24,

      shadowColor: '#000',

      shadowOpacity: 0.35,

      shadowRadius: 24,

      shadowOffset: {
        width: 0,
        height: 10,
      },

      elevation: 10,
    },

    pvLabel: {
      fontSize: 10,
      color:
        colors.textSecondary,

      letterSpacing: 1.4,

      fontWeight: '600',
    },

    pvValue: {
      fontSize: 38,
      fontWeight: '700',

      color:
        colors.textPrimary,

      marginTop: 8,
      marginBottom: 6,

      fontFamily:
        'Courier New',

      letterSpacing: -1.5,
    },

    pvRow: {
      flexDirection: 'row',
      alignItems: 'center',

      gap: 8,
    },

    pvSub: {
      fontSize: 12,
      color:
        colors.textSecondary,
    },

    filterRow: {
      flexDirection: 'row',

      gap: 10,

      marginTop: 18,
    },

    filterBtn: {
      paddingHorizontal: 14,
      paddingVertical: 8,

      borderRadius: 999,

      backgroundColor:
        colors.bgCard,
    },

    filterBtnActive: {
      backgroundColor:
        colors.gold,
    },

    filterText: {
      fontSize: 11,
      fontWeight: '700',

      color:
        colors.textSecondary,
    },

    filterTextActive: {
      color: '#000',
    },

    chartWrap: {
      marginTop: 22,
    },

    chartLabels: {
      flexDirection: 'row',

      justifyContent:
        'space-between',

      marginTop: 6,

      paddingHorizontal: 2,
    },

    chartLabel: {
      fontSize: 10,
      color:
        colors.textMuted,
    },

    statsRow: {
      flexDirection: 'row',

      gap: 10,

      paddingHorizontal: 20,

      marginBottom: 18,
    },

    donutCard: {
      marginHorizontal: 20,
      marginBottom: 18,

      backgroundColor:
        colors.bgCard,

      borderRadius: 24,

      borderWidth: 1,
      borderColor:
        colors.border,

      padding: 20,
    },

    donutRow: {
      flexDirection: 'row',
      alignItems: 'center',

      gap: 18,
    },

    legend: {
      flex: 1,
      gap: 8,
    },

    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',

      gap: 8,
    },

    legendDot: {
      width: 8,
      height: 8,

      borderRadius: 4,
    },

    legendName: {
      flex: 1,

      fontSize: 12,

      color:
        colors.textSecondary,
    },

    legendPct: {
      fontSize: 12,
      fontWeight: '600',

      color:
        colors.textPrimary,

      fontFamily:
        'Courier New',
    },

    section: {
      paddingHorizontal: 20,
      paddingBottom: 40,
    },
  });