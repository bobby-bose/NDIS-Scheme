/**
 * TestimonialsCarousel Component
 * Auto-scrolling horizontal carousel with testimonial cards
 * Features pause on hover and reduced motion support
 * Light theme with violet accents and white cards
 */

import { useRef, useState, useEffect } from 'react'
import { Box, Container, Typography, Paper, Avatar } from '@mui/material'
import { useHome } from '../hooks/useContent'
import { gradients, shadows } from '../theme/theme.js'

export default function TestimonialsCarousel() {
  const home = useHome()
  const trackRef = useRef(null)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Double the testimonials for seamless infinite scroll
  const allTestimonials = [...home.testimonials.cards, ...home.testimonials.cards]

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F9FAFB', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            color: '#111827',
            fontWeight: 700,
            textAlign: 'center',
            mb: 8,
          }}
        >
          {home.testimonials.title}
        </Typography>
      </Container>

      {/* Carousel Container */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          '&:hover': {
            '& .testimonial-track': {
              animationPlayState: 'paused',
            },
          },
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        {/* Scrolling Track */}
        <Box
          ref={trackRef}
          className="testimonial-track"
          sx={{
            display: 'flex',
            gap: 4,
            px: 2,
            animation: prefersReducedMotion ? 'none' : 'scrollTestimonials 40s linear infinite',
            animationPlayState: isPaused ? 'paused' : 'running',
            width: 'max-content',
            '@keyframes scrollTestimonials': {
              '0%': {
                transform: 'translateX(0)',
              },
              '100%': {
                transform: 'translateX(-50%)',
              },
            },
          }}
        >
          {allTestimonials.map((testimonial, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                width: 360,
                flexShrink: 0,
                bgcolor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: 4,
                p: 4,
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                boxShadow: shadows.card,
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: shadows.cardHover,
                },
              }}
            >
              {/* Top accent strip */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: gradients.cardHeader,
                  borderRadius: '4px 4px 0 0',
                }}
              />
              <Box sx={{ textAlign: 'center', pt: 2 }}>
                <Avatar
                  src={testimonial.image}
                  alt={testimonial.name}
                  sx={{
                    width: 80,
                    height: 80,
                    mx: 'auto',
                    mb: 3,
                    border: '3px solid #E5E7EB',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
                <Typography
                  variant="body1"
                  sx={{
                    color: '#4B5563',
                    fontSize: '14px',
                    lineHeight: 1.7,
                    mb: 3,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  &ldquo;{testimonial.review}&rdquo;
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: '#6D28D9',
                    fontWeight: 600,
                  }}
                >
                  {testimonial.name}
                </Typography>
              </Box>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
