/**
 * MUI Theme Configuration
 * Violet/Teal color system with light backgrounds
 * Primary: Violet gradient (#6D28D9 → #9333EA)
 * Secondary: Teal accent (#14B8A6)
 */

import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7C3AED', // Violet
      light: '#9333EA',
      dark: '#6D28D9',
    },
    secondary: {
      main: '#14B8A6', // Teal
      light: '#2DD4BF',
      dark: '#0D9488',
    },
    background: {
      default: '#F9FAFB', // Very light grey
      paper: '#FFFFFF',
    },
    text: {
      primary: '#111827', // Dark heading
      secondary: '#4B5563', // Body text
    },
    grey: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },
  },
  typography: {
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    h1: { fontWeight: 800, color: '#111827' },
    h2: { fontWeight: 700, color: '#111827' },
    h3: { fontWeight: 700, color: '#111827' },
    h4: { fontWeight: 700, color: '#111827' },
    h5: { fontWeight: 700, color: '#111827' },
    h6: { fontWeight: 600, color: '#111827' },
    body1: { color: '#4B5563' },
    body2: { color: '#4B5563' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999, // rounded-full
          textTransform: 'none',
          fontWeight: 600,
          padding: '12px 24px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: 16,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
})

// Export color constants for use in sx props
export const colors = {
  violet: {
    start: '#6D28D9',
    end: '#9333EA',
    main: '#7C3AED',
  },
  teal: '#14B8A6',
  background: '#F9FAFB',
  card: '#FFFFFF',
  footer: '#111827',
  text: {
    heading: '#111827',
    body: '#4B5563',
    muted: '#9CA3AF',
  },
  border: '#E5E7EB',
}

// Export gradient styles
export const gradients = {
  violet: 'linear-gradient(to right, #6D28D9, #9333EA)',
  cardHeader: 'linear-gradient(to right, #6D28D9, #14B8A6)',
  hero: 'linear-gradient(135deg, rgba(109,40,217,0.9), rgba(147,51,234,0.85))',
}

// Export shadow styles
export const shadows = {
  card: '0 10px 25px rgba(0,0,0,0.05)',
  cardHover: '0 20px 40px rgba(0,0,0,0.1)',
  button: '0 4px 14px rgba(109,40,217,0.3)',
}

// Export alert colors
export const alerts = {
  yellow: {
    bg: '#FEF3C7',
    border: '#F59E0B',
  },
  blue: {
    bg: '#E0F2FE',
    border: '#0284C7',
  },
  purple: {
    bg: '#F3E8FF',
    border: '#7C3AED',
  },
}
