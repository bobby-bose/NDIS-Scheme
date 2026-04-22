/**
 * Footer Component
 * Site footer with brand info, navigation links, and contact details
 * Uses MUI components and centralized content from siteContent.json
 * Dark footer with violet accent colors
 */

import { Box, Container, Grid, Typography, Link, IconButton } from '@mui/material'
import { NavLink } from 'react-router-dom'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import { useSite, useFooter } from '../hooks/useContent'
import { getIcon } from '../utils/icons.jsx'

export default function Footer() {
  const site = useSite()
  const footer = useFooter()
  const currentYear = new Date().getFullYear()

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#111827', // Dark footer background
        color: 'white',
        pt: { xs: 6, md: 8 },
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 6, lg: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#A78BFA' }}>
              {site.name}
            </Typography>
            <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 3, lineHeight: 1.6 }}>
              {footer.brand.description}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {footer.social.map((social) => {
                const IconComponent = getIcon(social.platform)
                return (
                  <IconButton
                    key={social.platform}
                    href="#"
                    aria-label={social.label}
                    sx={{
                      color: '#9CA3AF',
                      '&:hover': {
                        color: '#A78BFA',
                        bgcolor: 'rgba(167,139,250,0.1)',
                      },
                    }}
                  >
                    <IconComponent fontSize="small" />
                  </IconButton>
                )
              })}
            </Box>
          </Grid>

          {/* Navigation Columns */}
          {footer.columns.map((column, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 3, color: 'white', fontSize: '16px' }}>
                {column.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {column.links ? (
                  // Link column
                  column.links.map((link, linkIndex) => (
                    <Box component="li" key={linkIndex} sx={{ mb: 1.5 }}>
                      <Link
                        component={NavLink}
                        to={link.path}
                        sx={{
                          color: '#9CA3AF',
                          textDecoration: 'none',
                          fontSize: '14px',
                          '&:hover': {
                            color: '#A78BFA',
                          },
                        }}
                      >
                        {link.label}
                      </Link>
                    </Box>
                  ))
                ) : (
                  // Contact info column
                  column.items.map((item, itemIndex) => (
                    <Box
                      component="li"
                      key={itemIndex}
                      sx={{ mb: 1.5, display: 'flex', alignItems: 'flex-start', gap: 1 }}
                    >
                      {item.type === 'phone' && <PhoneIcon sx={{ fontSize: 16, color: '#14B8A6', mt: 0.3 }} />}
                      {item.type === 'email' && <EmailIcon sx={{ fontSize: 16, color: '#14B8A6', mt: 0.3 }} />}
                      {item.type === 'address' && <LocationOnIcon sx={{ fontSize: 16, color: '#14B8A6', mt: 0.3 }} />}
                      <Typography variant="body2" sx={{ color: '#9CA3AF', lineHeight: 1.6 }}>
                        {item.value}
                      </Typography>
                    </Box>
                  ))
                )}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom Bar */}
        <Box
          sx={{
            mt: 6,
            pt: 3,
            borderTop: '1px solid #374151',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: '#6B7280' }}>
            © {currentYear} {site.name}. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="#" sx={{ color: '#6B7280', fontSize: '14px', textDecoration: 'none', '&:hover': { color: '#A78BFA' } }}>
              Privacy Policy
            </Link>
            <Link href="#" sx={{ color: '#6B7280', fontSize: '14px', textDecoration: 'none', '&:hover': { color: '#A78BFA' } }}>
              Terms of Service
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
