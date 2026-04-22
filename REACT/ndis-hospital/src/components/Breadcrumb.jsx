/**
 * Breadcrumb Component
 * Navigation breadcrumb showing current page path
 * Uses MUI Breadcrumbs with Router Link integration
 */

import { Box, Breadcrumbs as MuiBreadcrumbs, Link, Typography } from '@mui/material'
import { NavLink } from 'react-router-dom'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'

export default function Breadcrumb({ items }) {
  return (
    <Box
      sx={{
        bgcolor: '#064E3B',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        py: 1.5,
      }}
    >
      <MuiBreadcrumbs
        separator={<NavigateNextIcon fontSize="small" sx={{ color: 'rgba(255,255,255,0.5)' }} />}
        aria-label="breadcrumb"
        sx={{
          px: { xs: 2, md: 4 },
          maxWidth: 1200,
          mx: 'auto',
        }}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          if (isLast) {
            return (
              <Typography
                key={index}
                color="white"
                fontWeight={600}
                fontSize="14px"
              >
                {item.label}
              </Typography>
            )
          }

          return (
            <Link
              key={index}
              component={NavLink}
              to={item.path}
              sx={{
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                fontSize: '14px',
                '&:hover': {
                  color: '#22C55E',
                },
              }}
            >
              {item.label}
            </Link>
          )
        })}
      </MuiBreadcrumbs>
    </Box>
  )
}
