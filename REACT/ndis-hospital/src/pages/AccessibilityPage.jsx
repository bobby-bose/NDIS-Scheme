/**
 * AccessibilityPage Component
 * Accessibility features and support page with cards, grids, and FAQ accordion
 * Uses MUI components and centralized content from siteContent.json
 * Light theme with violet/teal color system
 */

import { useState } from 'react'
import { Box, Container, Typography, Grid, Card, CardContent, Paper, Accordion, AccordionSummary, AccordionDetails, Button } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import TopBar from '../components/TopBar.jsx'
import Footer from '../components/Footer.jsx'
import BackToTop from '../components/BackToTop.jsx'
import CookieConsent from '../components/CookieConsent.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useAccessibility } from '../hooks/useContent'
import { getIcon } from '../utils/icons.jsx'
import { gradients, shadows } from '../theme/theme.js'

export default function AccessibilityPage() {
  const accessibility = useAccessibility()
  const [expandedPanel, setExpandedPanel] = useState(null)

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedPanel(isExpanded ? panel : null)
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar />
      <Navbar />

      <Box component="main" id="main-content" sx={{ flex: 1 }}>
        <Breadcrumb items={accessibility.breadcrumb.items} />
        {/* <PageHeader title={accessibility.page.title} leadText={accessibility.page.leadText} /> */}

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
                src="/images/11.jpg"
                alt={accessibility.heroImageAlt}
                sx={{
                  width: '100%',
                  maxHeight: 400,
                  objectFit: 'cover',
                }}
              />
            </Paper>
          </Container>
        </Box>

        {/* Physical Accessibility Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F9FAFB' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 2, textAlign: 'center' }}>
              {accessibility.physicalAccessibility.title}
            </Typography>
            <Typography variant="body1" sx={{ color: '#4B5563', mb: 8, lineHeight: 1.7, textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
              {accessibility.physicalAccessibility.leadText}
            </Typography>

            <Grid container spacing={4}>
              {accessibility.physicalAccessibility.cards.map((card, index) => {
                const IconComponent = getIcon(card.icon)
                return (
                  <Grid size={{ xs: 12, md: 4 }} key={index}>
                    <Card
                      sx={{
                        bgcolor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: 4,
                        height: '100%',
                        boxShadow: shadows.card,
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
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
                      <CardContent sx={{ p: 4, pt: 5, textAlign: 'center' }}>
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
                        <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700, mb: 3 }}>
                          {card.title}
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, textAlign: 'left' }}>
                          {card.items.map((item, itemIndex) => (
                            <Box component="li" key={itemIndex} sx={{ color: '#4B5563', py: 0.5, fontSize: '14px', display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Box sx={{ color: '#14B8A6', fontWeight: 700 }}>✓</Box> {item}
                            </Box>
                          ))}
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                )
              })}
            </Grid>
          </Container>
        </Box>

        {/* Sensory Accommodations Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F3E8FF' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 2, textAlign: 'center' }}>
              {accessibility.sensoryAccommodations.title}
            </Typography>
            <Typography variant="body1" sx={{ color: '#4B5563', mb: 8, lineHeight: 1.7, textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
              {accessibility.sensoryAccommodations.leadText}
            </Typography>

            <Grid container spacing={4}>
              {accessibility.sensoryAccommodations.cards.map((card, index) => {
                const IconComponent = getIcon(card.icon)
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                    <Card
                      sx={{
                        bgcolor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: 4,
                        height: '100%',
                        boxShadow: shadows.card,
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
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
                      <CardContent sx={{ p: 4, pt: 5, textAlign: 'center' }}>
                        <Box sx={{ color: '#6D28D9', mb: 2 }}>
                          <IconComponent sx={{ fontSize: 40 }} />
                        </Box>
                        <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700, mb: 2 }}>
                          {card.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#4B5563', lineHeight: 1.6 }}>
                          {card.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )
              })}
            </Grid>
          </Container>
        </Box>

        {/* Communication Support Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F9FAFB' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 2, textAlign: 'center' }}>
              {accessibility.communicationSupport.title}
            </Typography>
            <Typography variant="body1" sx={{ color: '#4B5563', mb: 8, lineHeight: 1.7, textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
              {accessibility.communicationSupport.leadText}
            </Typography>

            <Grid container spacing={4}>
              {accessibility.communicationSupport.cards.map((card, index) => {
                const IconComponent = getIcon(card.icon)
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                    <Card
                      sx={{
                        bgcolor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: 4,
                        height: '100%',
                        boxShadow: shadows.card,
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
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
                      <CardContent sx={{ p: 4, pt: 5, textAlign: 'center' }}>
                        <Box sx={{ color: '#6D28D9', mb: 2 }}>
                          <IconComponent sx={{ fontSize: 40 }} />
                        </Box>
                        <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700, mb: 2 }}>
                          {card.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#4B5563', lineHeight: 1.6 }}>
                          {card.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )
              })}
            </Grid>
          </Container>
        </Box>

        {/* FAQ Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 8, textAlign: 'center' }}>
              {accessibility.faq.title}
            </Typography>

            <Box sx={{ maxWidth: 900, mx: 'auto' }}>
              {accessibility.faq.items.map((item, index) => (
                <Accordion
                  key={index}
                  expanded={expandedPanel === index}
                  onChange={handleAccordionChange(index)}
                  elevation={0}
                  sx={{
                    bgcolor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: 2,
                    mb: 2,
                    overflow: 'hidden',
                    boxShadow: shadows.card,
                    '&:before': {
                      display: 'none',
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: '#6D28D9' }} />}
                    sx={{
                      '&:hover': {
                        bgcolor: 'rgba(109,40,217,0.05)',
                      },
                    }}
                  >
                    <Typography sx={{ color: '#111827', fontWeight: 600 }}>
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ bgcolor: '#F9FAFB' }}>
                    <Typography sx={{ color: '#4B5563', lineHeight: 1.7 }}>
                      {item.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Container>
        </Box>

        {/* Final CTA Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, background: gradients.violet }}>
          <Container maxWidth="lg">
            <Box sx={{ textAlign: 'center', maxWidth: 600, mx: 'auto' }}>
              <Typography variant="h3" sx={{ color: 'white', fontWeight: 700, mb: 3 }}>
                {accessibility.finalCta.title}
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 6, fontSize: '1.125rem' }}>
                {accessibility.finalCta.text}
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  component={NavLink}
                  to={accessibility.finalCta.primaryButton.path}
                  variant="contained"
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
                    },
                  }}
                >
                  {accessibility.finalCta.primaryButton.text}
                </Button>
                <Button
                  component={NavLink}
                  to={accessibility.finalCta.secondaryButton.path}
                  variant="outlined"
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
                  {accessibility.finalCta.secondaryButton.text}
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>
      </Box>

      <Footer />
      <BackToTop />
      <CookieConsent />
    </Box>
  )
}
