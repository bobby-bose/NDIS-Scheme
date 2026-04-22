/**
 * PageHeader Component
 * Reusable page header with violet gradient background, title, and subtitle
 * Used across Services, Accessibility, Booking, and Contact pages
 */

import { Box, Container, Typography } from '@mui/material'
import { gradients } from '../theme/theme.js'

export default function PageHeader({ title, leadText }) {
  return (
    <Box
      sx={{
        background: gradients.violet,
        color: 'white',
        py: { xs: 5, md: 7 },
        position: 'relative',
      }}
    >
      {/* Subtle overlay for depth */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(255,255,255,0.05)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            color: 'white',
            mb: 2,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          {title}
        </Typography>
        {leadText && (
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255,255,255,0.9)',
              fontWeight: 400,
              maxWidth: 800,
              lineHeight: 1.6,
              fontSize: { xs: '1rem', md: '1.125rem' },
            }}
          >
            {leadText}
          </Typography>
        )}
      </Container>
    </Box>
  )
}
