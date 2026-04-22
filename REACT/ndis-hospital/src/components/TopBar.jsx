/**
 * TopBar Component
 * Displays the top announcement bar with teal accent background
 * Uses MUI components only - no custom CSS
 */

import { Box, Typography } from '@mui/material'
import { useSite } from '../hooks/useContent'

export default function TopBar() {
  const site = useSite()

  return (
    <Box
      sx={{
        bgcolor: '#14B8A6',
        color: 'white',
        py: 0.75,
        textAlign: 'center',
        width: '100%',
        left: 0,
        top: 0,
        borderRadius: 0,
        margin: 0,
      }}
    >
      <Typography
        variant="body2"
        sx={{
          fontSize: '14px',
          fontWeight: 500,
          letterSpacing: '0.5px',
        }}
      >
        {site.topBarMessage}
      </Typography>
    </Box>
  )
}
