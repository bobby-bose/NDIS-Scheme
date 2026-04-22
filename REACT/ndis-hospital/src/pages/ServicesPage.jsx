/**
 * ServicesPage Component
 * Services listing page with categories, service lists, and callouts
 * Uses MUI components and centralized content from siteContent.json
 * Light theme with violet/teal color system
 */

import { Box, Container, Typography, Paper, List, ListItem, ListItemIcon, ListItemText, Grid, Card, CardContent } from '@mui/material'
import CheckIcon from '@mui/icons-material/Check'
import Navbar from '../components/Navbar.jsx'
import TopBar from '../components/TopBar.jsx'
import Footer from '../components/Footer.jsx'
import BackToTop from '../components/BackToTop.jsx'
import CookieConsent from '../components/CookieConsent.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import Callout from '../components/Callout.jsx'
import { useServices } from '../hooks/useContent'
import { getIcon } from '../utils/icons.jsx'
import { gradients, shadows } from '../theme/theme.js'

export default function ServicesPage() {
  const services = useServices()

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar />
      <Navbar />

      <Box component="main" id="main-content" sx={{ flex: 1 }}>
        <Breadcrumb items={services.breadcrumb.items} />
    
        {/* Hero Image */}
        <Box sx={{ bgcolor: '#F9FAFB', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid #E5E7EB',
                boxShadow: shadows.card,
              }}
            >
              <Box
                component="img"
                src="/images/3.jpg"
                alt={services.heroImageAlt}
                sx={{
                  width: '100%',
                  height: { xs: 200, md: 400 },
                  objectFit: 'cover',
                }}
              />
            </Paper>
          </Container>
        </Box>

        {/* Service Categories */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F9FAFB' }}>
          <Container maxWidth="lg">
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {services.categories.map((category, index) => {
                const IconComponent = getIcon(category.icon)

                return (
                  <Card
                    key={category.id}
                    id={category.id}
                    elevation={0}
                    sx={{
                      bgcolor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: 4,
                      boxShadow: shadows.card,
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {/* Top gradient strip */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 4,
                        background: gradients.cardHeader,
                      }}
                    />
                    <CardContent sx={{ p: { xs: 4, md: 6 }, pt: { xs: 5, md: 7 } }}>
                      {/* Category Header */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                        <Box
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: 'rgba(109,40,217,0.1)',
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#6D28D9',
                          }}
                        >
                          <IconComponent sx={{ fontSize: 28 }} />
                        </Box>
                        <Typography variant="h4" sx={{ color: '#111827', fontWeight: 700 }}>
                          {category.title}
                        </Typography>
                      </Box>

                      {/* Description */}
                      <Typography variant="body1" sx={{ color: '#4B5563', mb: 4, lineHeight: 1.7, fontSize: '1.125rem' }}>
                        {category.description}
                      </Typography>

                      {/* Service Items */}
                      <Grid container spacing={2}>
                        {category.items.map((item, itemIndex) => (
                          <Grid size={{ xs: 12, md: 6 }} key={itemIndex}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, py: 1 }}>
                              <CheckIcon sx={{ color: '#14B8A6', fontSize: 20, mt: 0.3 }} />
                              <Typography sx={{ color: '#4B5563', fontSize: '16px', lineHeight: 1.6 }}>
                                {item}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>

                      {/* Callout if present */}
                      {category.callout && (
                        <Box sx={{ mt: 4 }}>
                          <Callout
                            type={category.callout.type}
                            title={category.callout.title}
                            message={category.callout.message}
                          />
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </Box>

            {/* Final CTA */}
            {services.finalCta && (
              <Box sx={{ mt: 8 }}>
                <Callout
                  type={services.finalCta.type}
                  title={services.finalCta.title}
                  message={services.finalCta.message}
                />
              </Box>
            )}
          </Container>
        </Box>
      </Box>

      <Footer />
      <BackToTop />
      <CookieConsent />
    </Box>
  )
}
