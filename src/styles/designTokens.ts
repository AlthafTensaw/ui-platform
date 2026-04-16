/**
 * Design Tokens — TypeScript mirror of tokens.css.
 * Use for programmatic access (e.g. inline styles in edge cases, Storybook args).
 * Prefer CSS custom properties in component CSS modules.
 */

export const colors = {
  primary:        '#14B8A6',
  primaryHover:   '#0D9488',
  primaryDark:    '#0F766E',
  primaryLight:   '#ECFDF5',

  white:          '#FFFFFF',
  gray50:         '#F9FAFB',
  gray100:        '#F3F4F6',
  gray200:        '#E5E7EB',
  gray300:        '#D1D5DB',
  gray400:        '#9CA3AF',
  gray500:        '#6B7280',
  gray600:        '#4B5563',
  gray700:        '#374151',
  gray800:        '#1F2937',
  gray900:        '#111827',

  success:        '#16A34A',
  successLight:   '#DCFCE7',
  warning:        '#D97706',
  warningLight:   '#FEF3C7',
  error:          '#DC2626',
  errorLight:     '#FEE2E2',
  info:           '#2563EB',
  infoLight:      '#DBEAFE',

  border:         '#D1D5DB',
  borderLight:    '#E5E7EB',
  borderFocus:    '#14B8A6',
  backdrop:       'rgba(15, 23, 42, 0.5)',
} as const;

export const spacing = {
  1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48,
} as const;

export const radii = {
  sm: 6, md: 8, lg: 12, full: 9999,
} as const;

export const typography = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  sizeXs: 12, sizeSm: 13, sizeBase: 14, sizeMd: 16, sizeLg: 18, sizeXl: 20, size2xl: 24,
  weightRegular: 400, weightMedium: 500, weightSemibold: 600, weightBold: 700,
} as const;

export const shadows = {
  sm:    '0 1px 2px rgba(0, 0, 0, 0.05)',
  md:    '0 2px 8px rgba(15, 118, 110, 0.08)',
  lg:    '0 4px 16px rgba(15, 118, 110, 0.12)',
  modal: '0 8px 32px rgba(15, 23, 42, 0.18)',
} as const;

export const zIndex = {
  base: 0, dropdown: 100, sticky: 200, overlay: 300, modal: 400, toast: 500, tooltip: 600,
} as const;
