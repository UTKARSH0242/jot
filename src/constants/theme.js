export const lightColors = {
  background: '#F9F6F0', // Soft creamy off-white Base
  surface: '#FFFFFF',    // White for cards
  primary: '#E97262',    // Vibrant coral/rose for actions
  text: '#2D3748',       // Soft slate black
  textMuted: '#718096',  // Cool gray
  border: '#8FBC8F',     // Sage green borders
  error: '#E53E3E',
  success: '#38A169',
};

export const darkColors = {
  background: '#0D0E1C', // Deep Midnight Blue
  surface: '#17192F',    // Deep Navy/Purple mix
  primary: '#A78BFA',    // Bright Amethyst (Vibrant Purple)
  text: '#E2E8F0',       // Soft silver
  textMuted: '#94A3B8',
  border: '#312E81',     // Deep Indigo border
  error: '#FC8181',
  success: '#68D391',
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
  },
  caption: {
    fontSize: 14,
    fontWeight: '500', // made slightly bolder for readability with new colors
  },
};

export const borderRadius = {
  small: 8,
  medium: 16, // Smoother, softer corners
  large: 24,
  circular: 9999,
};

// Legacy fallback if needed
export const theme = {
  colors: lightColors,
  spacing,
  typography,
  borderRadius
};
