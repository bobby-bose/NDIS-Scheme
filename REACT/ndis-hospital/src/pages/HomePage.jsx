/**
 * HomePage Component
 * Main landing page with hero, quick access cards, welcome section,
 * services preview, stats, and testimonials carousel
 * Uses MUI components and centralized content
 * Light theme with violet/teal color system
 */

import { Box, Container, Typography, Button, Grid, Card, CardContent, Paper } from '@mui/material'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import TopBar from '../components/TopBar.jsx'
import Footer from '../components/Footer.jsx'
import BackToTop from '../components/BackToTop.jsx'
import CookieConsent from '../components/CookieConsent.jsx'
import { useHome, useSite } from '../hooks/useContent'
import { getIcon } from '../utils/icons.jsx'
import TestimonialsCarousel from '../components/TestimonialsCarousel.jsx'
import { gradients, shadows } from '../theme/theme.js'

export default function HomePage() {
  const home = useHome()
  const site = useSite()

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Skip to main content link for accessibility */}
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          top: -40,
          left: 0,
          bgcolor: '#6D28D9',
          color: 'white',
          px: 2,
          py: 1,
          textDecoration: 'none',
          zIndex: 10000,
          fontWeight: 600,
          borderRadius: '0 0 8px 0',
          '&:focus': { top: 0 },
        }}
      >
        Skip to main content
      </Box>

      <TopBar />
      <Navbar />

      <Box component="main" id="main-content" sx={{ flex: 1 }}>
        {/* Hero Section - Violet Gradient */}
        <Box
          sx={{
            background: gradients.violet,
            color: 'white',
            py: { xs: 8, md: 12 },
            px: { xs: 2, md: 4 },
            position: 'relative',
            minHeight: { xs: '500px', md: '600px' },
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* Background overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            }}
          />

          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
            <Box sx={{ maxWidth: 650 }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 800,
                  mb: 3,
                  color: 'white',
                  lineHeight: 1.2,
                }}
              >
                {home.hero.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 5,
                  color: 'rgba(255,255,255,0.9)',
                  fontWeight: 400,
                  lineHeight: 1.6,
                  fontSize: { xs: '1rem', md: '1.25rem' },
                }}
              >
                {home.hero.subtitle}
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Button
                  component={NavLink}
                  to={home.hero.primaryCta.path}
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: '#14B8A6',
                    color: 'white',
                    fontWeight: 600,
                    px: 5,
                    py: 1.5,
                    borderRadius: 9999,
                    boxShadow: '0 4px 14px rgba(20,184,166,0.4)',
                    '&:hover': {
                      bgcolor: '#0D9488',
                      boxShadow: '0 6px 20px rgba(20,184,166,0.5)',
                    },
                  }}
                >
                  {home.hero.primaryCta.text}
                </Button>
                <Button
                  component={NavLink}
                  to={home.hero.secondaryCta.path}
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: 'white',
                    fontWeight: 600,
                    px: 5,
                    py: 1.5,
                    borderRadius: 9999,
                    '&:hover': {
                      borderColor: 'white',
                      bgcolor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  {home.hero.secondaryCta.text}
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* Quick Access Section - Light Background */}
        <Box sx={{ bgcolor: '#F9FAFB', py: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <Typography
              variant="h3"
              sx={{
                color: '#111827',
                fontWeight: 700,
                mb: 2,
                textAlign: 'center',
              }}
            >
              {home.quickAccess.title}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#4B5563',
                textAlign: 'center',
                maxWidth: 600,
                mx: 'auto',
                mb: 8,
              }}
            >
              Quick access to our most requested services
            </Typography>
            <Grid container spacing={4}>
              {home.quickAccess.cards.map((card, index) => {
                const IconComponent = getIcon(card.icon)
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                    <Card
                      sx={{
                        bgcolor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: 4,
                        height: '100%',
                        transition: 'all 0.3s ease',
                        boxShadow: shadows.card,
                        position: 'relative',
                        overflow: 'hidden',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: shadows.cardHover,
                        },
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
                      <CardContent sx={{ textAlign: 'center', p: 4, pt: 5 }}>
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            bgcolor: 'rgba(109,40,217,0.1)',
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 3,
                            color: '#6D28D9',
                          }}
                        >
                          <IconComponent sx={{ fontSize: 32 }} />
                        </Box>
                        <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700, mb: 2 }}>
                          {card.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#4B5563', mb: 3, lineHeight: 1.6 }}>
                          {card.description}
                        </Typography>
                        <Button
                          component={NavLink}
                          to={card.path}
                          variant="outlined"
                          size="small"
                          sx={{
                            borderColor: '#E5E7EB',
                            color: '#6D28D9',
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: 9999,
                            px: 3,
                            '&:hover': {
                              bgcolor: 'rgba(109,40,217,0.05)',
                              borderColor: '#6D28D9',
                            },
                          }}
                        >
                          {card.buttonText}
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                )
              })}
            </Grid>
          </Container>
        </Box>

        {/* Welcome Section - White Background */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
          <Container maxWidth="lg">
            <Grid container spacing={8} alignItems="center">
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 4 }}>
                  {home.welcome.title}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: '#4B5563', fontSize: '1.125rem', mb: 4, lineHeight: 1.7 }}
                >
                  {home.welcome.leadText}
                </Typography>
                {home.welcome.paragraphs.map((paragraph, index) => (
                  <Typography
                    key={index}
                    variant="body1"
                    sx={{ color: '#4B5563', mb: 2, lineHeight: 1.7 }}
                  >
                    {paragraph}
                  </Typography>
                ))}
                <Button
                  component={NavLink}
                  to={home.welcome.ctaButton.path}
                  variant="contained"
                  sx={{
                    mt: 3,
                    background: gradients.violet,
                    color: 'white',
                    fontWeight: 600,
                    px: 5,
                    py: 1.5,
                    borderRadius: 9999,
                    boxShadow: '0 4px 14px rgba(109,40,217,0.3)',
                    '&:hover': {
                      boxShadow: '0 6px 20px rgba(109,40,217,0.4)',
                    },
                  }}
                >
                  {home.welcome.ctaButton.text}
                </Button>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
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
                    src="/images/1.jpg"
                    alt={home.welcome.imageAlt}
                    sx={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
                    }}
                  />
                </Paper>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Services Preview Section - Light Violet Tint */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F3E8FF' }}>
          <Container maxWidth="lg">
            <Typography
              variant="h3"
              sx={{
                color: '#111827',
                fontWeight: 700,
                mb: 2,
                textAlign: 'center',
              }}
            >
              {home.servicesPreview.title}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#4B5563',
                textAlign: 'center',
                maxWidth: 700,
                mx: 'auto',
                mb: 10,
                fontSize: '1.125rem',
              }}
            >
              {home.servicesPreview.leadText}
            </Typography>
            <Grid container spacing={4}>
              {home.servicesPreview.cards.map((card, index) => {
                const IconComponent = getIcon(card.icon)
                return (
                  <Grid size={{ xs: 12, md: 4 }} key={index}>
                    <Card
                      sx={{
                        bgcolor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: 4,
                        height: '100%',
                        transition: 'all 0.3s ease',
                        boxShadow: shadows.card,
                        position: 'relative',
                        overflow: 'hidden',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: shadows.cardHover,
                        },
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
                      <CardContent sx={{ textAlign: 'center', p: 5, pt: 6 }}>
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            bgcolor: 'rgba(109,40,217,0.1)',
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 3,
                            color: '#6D28D9',
                          }}
                        >
                          <IconComponent sx={{ fontSize: 32 }} />
                        </Box>
                        <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700, mb: 2 }}>
                          {card.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#4B5563', mb: 4, lineHeight: 1.6 }}>
                          {card.description}
                        </Typography>
                        <Button
                          component={NavLink}
                          to={card.path}
                          variant="outlined"
                          size="small"
                          sx={{
                            borderColor: '#E5E7EB',
                            color: '#6D28D9',
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: 9999,
                            px: 3,
                            '&:hover': {
                              bgcolor: 'rgba(109,40,217,0.05)',
                              borderColor: '#6D28D9',
                            },
                          }}
                        >
                          {card.buttonText}
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                )
              })}
            </Grid>
          </Container>
        </Box>

        {/* Stats Section - Violet Gradient */}
        <Box sx={{ py: { xs: 8, md: 12 }, background: gradients.violet }}>
          <Container maxWidth="lg">
            <Typography
              variant="h2"
              sx={{
                color: 'white',
                fontWeight: 800,
                textAlign: 'center',
                mb: 3,
                fontSize: { xs: '2rem', md: '3rem' },
              }}
            >
              {home.stats.title}
            </Typography>
            <Grid container spacing={6} justifyContent="center" sx={{ mt: 4 }}>
              {home.stats.items.map((stat, index) => (
                <Grid size={{ xs: 6, md: 3 }} key={index}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography
                      variant="h2"
                      sx={{
                        color: 'white',
                        fontWeight: 700,
                        fontSize: { xs: '2.5rem', md: '3.5rem' },
                        mb: 1,
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                      {stat.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Testimonials Section */}
        <TestimonialsCarousel />
      </Box>

      <Footer />
      <BackToTop />
      <CookieConsent />
    </Box>
  )
}
