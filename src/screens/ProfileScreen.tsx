/**
 * screens/ProfileScreen.tsx
 */

import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  colors,
} from '../theme';

import {
  StatBox,
} from '../components';

// ─────────────────────────────────────────────────────────────
// MENU DATA
// ─────────────────────────────────────────────────────────────

const MENU_ITEMS = [
  {
    icon: '🔔',
    label: 'Price Alerts',
    sub: '3 active',
  },

  {
    icon: '📊',
    label: 'Performance Report',
    sub: 'FY 2025–26',
  },

  {
    icon: '📄',
    label: 'Tax P&L Statement',
    sub: 'Download PDF',
  },

  {
    icon: '🔗',
    label: 'Linked Brokers',
    sub: 'Zerodha · Angel',
  },

  {
    icon: '⚙️',
    label: 'Settings',
    sub: 'App preferences',
  },
];

// ─────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const [
    notifications,
    setNotifications,
  ] = useState(true);

  // ─── Dynamic Actions ─────────────────────────────────────

  const handleMenuPress = (
    label: string,
  ) => {
    Alert.alert(
      label,
      `${label} clicked`,
    );
  };

  const handleEditProfile =
    () => {
      Alert.alert(
        'Edit Profile',
        'Profile editing coming soon',
      );
    };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },

        {
          text: 'Logout',
          style: 'destructive',
          onPress: () =>
            console.log(
              'Logged out',
            ),
        },
      ],
    );
  };

  // ─── UI ─────────────────────────────────────────────────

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
      >
        {/* Header */}
        <View style={styles.header}>
          <Text
            style={styles.overline}
          >
            INVESTOR PROFILE
          </Text>

          <TouchableOpacity
            style={styles.editBtn}
            activeOpacity={0.7}
            onPress={
              handleEditProfile
            }
          >
            <Text
              style={styles.editText}
            >
              Edit
            </Text>
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View
          style={styles.profileCard}
        >
          <View
            style={styles.avatar}
          >
            <Text
              style={
                styles.avatarText
              }
            >
              AA
            </Text>
          </View>

          <Text style={styles.name}>
            Astha Agarwal
          </Text>

          <Text style={styles.role}>
            Head of Listed
            Equities
          </Text>

          <View
            style={styles.tagRow}
          >
            <View
              style={styles.tag}
            >
              <Text
                style={
                  styles.tagText
                }
              >
                Asnu Finvest
              </Text>
            </View>

            <View
              style={styles.tag}
            >
              <Text
                style={
                  styles.tagText
                }
              >
                Blindspot
                Investing
              </Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View
          style={styles.statsRow}
        >
          <StatBox
            label="HOLDINGS"
            value="14"
          />

          <StatBox
            label="P&L"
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

        {/* Preferences */}
        <View style={styles.card}>
          <Text
            style={
              styles.sectionTitle
            }
          >
            PREFERENCES
          </Text>

          <View
            style={styles.toggleRow}
          >
            <View
              style={
                styles.menuIconWrap
              }
            >
              <Text
                style={{
                  fontSize: 17,
                }}
              >
                📲
              </Text>
            </View>

            <View
              style={{ flex: 1 }}
            >
              <Text
                style={
                  styles.menuLabel
                }
              >
                Push
                Notifications
              </Text>

              <Text
                style={
                  styles.menuSub
                }
              >
                Price alerts &
                concall reminders
              </Text>
            </View>

            <Switch
              value={
                notifications
              }
              onValueChange={
                setNotifications
              }
              trackColor={{
                false:
                  colors.border,
                true: `${colors.gold}55`,
              }}
              thumbColor={
                notifications
                  ? colors.gold
                  : colors.textMuted
              }
            />
          </View>
        </View>

        {/* Menu */}
        <View style={styles.card}>
          <Text
            style={
              styles.sectionTitle
            }
          >
            ACCOUNT
          </Text>

          {MENU_ITEMS.map(
            ({
              icon,
              label,
              sub,
            }) => (
              <TouchableOpacity
                key={label}
                style={
                  styles.menuItem
                }
                activeOpacity={
                  0.7
                }
                onPress={() =>
                  handleMenuPress(
                    label,
                  )
                }
              >
                <View
                  style={
                    styles.menuIconWrap
                  }
                >
                  <Text
                    style={{
                      fontSize: 17,
                    }}
                  >
                    {icon}
                  </Text>
                </View>

                <View
                  style={{ flex: 1 }}
                >
                  <Text
                    style={
                      styles.menuLabel
                    }
                  >
                    {label}
                  </Text>

                  {sub && (
                    <Text
                      style={
                        styles.menuSub
                      }
                    >
                      {sub}
                    </Text>
                  )}
                </View>

                <Text
                  style={
                    styles.menuArrow
                  }
                >
                  ›
                </Text>
              </TouchableOpacity>
            ),
          )}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutCard}
          activeOpacity={0.7}
          onPress={handleLogout}
        >
          <View
            style={[
              styles.menuIconWrap,
              {
                backgroundColor:
                  `${colors.red}18`,
              },
            ]}
          >
            <Text
              style={{
                fontSize: 17,
              }}
            >
              🚪
            </Text>
          </View>

          <Text
            style={
              styles.logoutText
            }
          >
            Sign Out
          </Text>
        </TouchableOpacity>

        {/* Premium Footer */}
        <View style={styles.footer}>
          <View
            style={
              styles.footerDivider
            }
          />

          <Text
            style={
              styles.footerBrand
            }
          >
            StockFolio
          </Text>

          <Text
            style={
              styles.footerTagline
            }
          >
            Smart investing for
            modern portfolios
          </Text>

          <View
            style={
              styles.footerMetaRow
            }
          >
            <View
              style={
                styles.footerPill
              }
            >
              <Text
                style={
                  styles.footerPillText
                }
              >
                v2.0.0
              </Text>
            </View>

            <Text
              style={
                styles.footerDot
              }
            >
              •
            </Text>

            <Text
              style={
                styles.footerMeta
              }
            >
              Built with React
              Native
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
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

    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 18,
  },

  overline: {
    fontSize: 10,
    color:
      colors.textSecondary,

    letterSpacing: 1.2,
    fontWeight: '700',
  },

  editBtn: {
    backgroundColor:
      `${colors.gold}18`,

    borderWidth: 1,
    borderColor:
      `${colors.gold}35`,

    borderRadius: 999,

    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  editText: {
    fontSize: 12,
    fontWeight: '700',

    color: colors.gold,
  },

  profileCard: {
    marginHorizontal: 20,
    marginBottom: 18,

    backgroundColor:
      colors.bgCard,

    borderRadius: 30,

    borderWidth: 1,
    borderColor:
      colors.border,

    alignItems: 'center',

    paddingVertical: 30,
    paddingHorizontal: 24,
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 28,

    backgroundColor:
      colors.gold,

    alignItems: 'center',
    justifyContent:
      'center',

    marginBottom: 18,
  },

  avatarText: {
    fontSize: 28,
    fontWeight: '700',

    color: '#000',
  },

  name: {
    fontSize: 26,
    fontWeight: '700',

    color:
      colors.textPrimary,
  },

  role: {
    fontSize: 13,

    color:
      colors.textSecondary,

    marginTop: 6,
  },

  tagRow: {
    flexDirection: 'row',
    gap: 8,

    marginTop: 18,

    flexWrap: 'wrap',

    justifyContent:
      'center',
  },

  tag: {
    backgroundColor:
      `${colors.gold}15`,

    borderWidth: 1,
    borderColor:
      `${colors.gold}35`,

    borderRadius: 999,

    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  tagText: {
    fontSize: 11,
    fontWeight: '700',

    color: colors.gold,
  },

  statsRow: {
    flexDirection: 'row',

    gap: 10,

    paddingHorizontal: 20,

    marginBottom: 18,
  },

  card: {
    marginHorizontal: 20,
    marginBottom: 18,

    backgroundColor:
      colors.bgCard,

    borderRadius: 28,

    borderWidth: 1,
    borderColor:
      colors.border,

    paddingHorizontal: 18,
    paddingVertical: 12,
  },

  sectionTitle: {
    fontSize: 10,
    fontWeight: '700',

    color:
      colors.textSecondary,

    letterSpacing: 1,

    marginBottom: 12,
    marginTop: 6,
  },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 14,

    paddingVertical: 12,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 14,

    paddingVertical: 14,

    borderBottomWidth: 1,
    borderBottomColor:
      '#0e1525',
  },

  menuIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,

    backgroundColor:
      colors.bgElevated,

    borderWidth: 1,
    borderColor:
      colors.border,

    alignItems: 'center',
    justifyContent:
      'center',
  },

  menuLabel: {
    fontSize: 14,
    fontWeight: '600',

    color:
      colors.textPrimary,
  },

  menuSub: {
    fontSize: 11,

    color:
      colors.textSecondary,

    marginTop: 3,
  },

  menuArrow: {
    fontSize: 22,

    color:
      colors.textMuted,
  },

  logoutCard: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 14,

    marginHorizontal: 20,

    backgroundColor:
      colors.bgCard,

    borderWidth: 1,
    borderColor:
      colors.border,

    borderRadius: 24,

    paddingHorizontal: 18,
    paddingVertical: 18,
  },

  logoutText: {
    fontSize: 15,
    fontWeight: '700',

    color: colors.red,
  },

  // ─────────────────────────────────────────────────────────
  // PREMIUM FOOTER
  // ─────────────────────────────────────────────────────────

  footer: {
    alignItems: 'center',

    marginTop: 34,

    paddingHorizontal: 20,
  },

  footerDivider: {
    width: 80,
    height: 1,

    backgroundColor:
      '#1e293b',

    marginBottom: 18,
  },

  footerBrand: {
    fontSize: 20,
    fontWeight: '700',

    color:
      colors.textPrimary,

    letterSpacing: 0.4,
  },

  footerTagline: {
    fontSize: 12,

    color:
      colors.textSecondary,

    marginTop: 6,

    textAlign: 'center',

    lineHeight: 18,
  },

  footerMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 16,
  },

  footerPill: {
    backgroundColor:
      `${colors.gold}15`,

    borderWidth: 1,
    borderColor:
      `${colors.gold}30`,

    paddingHorizontal: 10,
    paddingVertical: 5,

    borderRadius: 999,
  },

  footerPillText: {
    fontSize: 10,
    fontWeight: '700',

    color: colors.gold,
  },

  footerDot: {
    marginHorizontal: 10,

    color:
      colors.textMuted,
  },

  footerMeta: {
    fontSize: 11,

    color:
      colors.textMuted,
  },
});