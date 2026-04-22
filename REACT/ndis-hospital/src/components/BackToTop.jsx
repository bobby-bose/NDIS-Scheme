/**
 * BackToTop Component
 * Floating button that appears when scrolling down
 * Smoothly scrolls to top when clicked
 * Uses MUI Fab component with scroll listener
 * Violet/teal color scheme for light theme
 */

import { useState, useEffect } from 'react'
import { Fab, Zoom } from '@mui/material'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    /**
     * Handle scroll event
     * Show button when scrolled past 300px
     */
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setVisible(currentScrollY > 300)
    }

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // Initial check
    handleScroll()

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  /**
   * Scroll to top smoothly
   */
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <Zoom in={visible}>
      <Fab
        onClick={scrollToTop}
        size="medium"
        aria-label="Back to top"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          bgcolor: '#6D28D9', // Violet
          color: 'white',
          boxShadow: '0 4px 14px rgba(109,40,217,0.4)',
          zIndex: 999,
          '&:hover': {
            bgcolor: '#7C3AED',
            transform: 'translateY(-4px)',
            boxShadow: '0 6px 20px rgba(109,40,217,0.5)',
          },
        }}
      >
        <KeyboardArrowUpIcon />
      </Fab>
    </Zoom>
  )
}
