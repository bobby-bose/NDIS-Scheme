/**
 * Callout Component
 * Alert-style boxes with different variants (info, warning, purple)
 * Used for important notices and information blocks
 * Light theme design with left border accent
 */

import { Box, Paper, Typography } from '@mui/material'
import InfoIcon from '@mui/icons-material/Info'
import WarningIcon from '@mui/icons-material/Warning'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

const variantStyles = {
  info: {
    bg: '#E0F2FE', // Light blue
    border: '#BFDBFE',
    accent: '#0284C7',
    icon: InfoIcon,
  },
  warning: {
    bg: '#FEF3C7', // Light yellow
    border: '#FDE68A',
    accent: '#F59E0B',
    icon: WarningIcon,
  },
  purple: {
    bg: '#F3E8FF', // Light purple
    border: '#E9D5FF',
    accent: '#7C3AED',
    icon: CheckCircleIcon,
  },
  teal: {
    bg: '#CCFBF1', // Light teal
    border: '#99F6E4',
    accent: '#14B8A6',
    icon: CheckCircleIcon,
  },
}

export default function Callout({ type = 'info', title, message, children }) {
  const styles = variantStyles[type]
  const IconComponent = styles.icon

  return (
    <Paper
      elevation={0}
      sx={{
        bgcolor: styles.bg,
        border: `1px solid ${styles.border}`,
        borderRadius: 2,
        p: 3,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left accent bar */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 4,
          bgcolor: styles.accent,
          borderRadius: '2px 0 0 2px',
        }}
      />

      <Box sx={{ display: 'flex', gap: 2, pl: 1 }}>
        <IconComponent sx={{ color: styles.accent, fontSize: 24, mt: 0.5 }} />
        <Box>
          {title && (
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                color: '#111827',
                mb: 0.5,
              }}
            >
              {title}
            </Typography>
          )}
          {message && (
            <Typography variant="body2" sx={{ color: '#4B5563' }}>
              {message}
            </Typography>
          )}
          {children}
        </Box>
      </Box>
    </Paper>
  )
}
