/**
 * Creator's design system.
 * On iOS the typeface is SF Pro (system). Weights and spacing follow the auth mockups.
 */
export const colors = {
  primary: '#32D783',
  primaryPressed: '#28C576',
  primaryDeep: '#0E9F6E',
  primarySoft: '#E9FBF3',
  gradientStart: '#42E695',
  gradientEnd: '#3BB2B8',
  background: '#FFFFFF',
  backgroundMuted: '#F8F9FA',
  text: '#111827',
  textBody: '#374151',
  textMuted: '#6B7280',
  placeholder: '#9CA3AF',
  border: '#E5E7EB',
  danger: '#DC2626',
  white: '#FFFFFF',
  overlay: 'rgba(17, 24, 39, 0.46)',
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

export const type = {
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700' as const,
    letterSpacing: -0.6,
    color: colors.text,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '400' as const,
    color: colors.textMuted,
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '500' as const,
    color: colors.textBody,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as const,
    color: colors.textBody,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as const,
    color: colors.textMuted,
  },
};
