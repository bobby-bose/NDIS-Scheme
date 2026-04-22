import { useState, useEffect } from 'react'
import { Snackbar, Alert, Button, Box, Typography } from '@mui/material'
import CookieIcon from '@mui/icons-material/Cookie'
import { useCookieConsent, useToastMessages } from '../hooks/useContent'

export default function CookieConsent() {
  const content = useCookieConsent()
  const toastMessages = useToastMessages()
  const [open, setOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    const hasConsent = localStorage.getItem('cookieConsent')
    if (!hasConsent) {
      const timer = setTimeout(() => { setOpen(true) }, 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAction = (type, msg) => {
    localStorage.setItem('cookieConsent', type)
    setOpen(false)
    setToastMessage(msg)
    setToastOpen(true)
  }

  return (
    <>
      <Snackbar
        open={open}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ width: '100%', bottom: 0, left: 0, right: 0, transform: 'none' }}
      >
        <Alert
          icon={<CookieIcon sx={{ color: '#7C3AED' }} />}
          severity="info"
          sx={{
            width: '100%',
            bgcolor: 'white',
            color: '#111827',
            borderTop: '1px solid #E5E7EB',
            borderRadius: 0, // Removed border radius
            boxShadow: '0 -4px 20px rgba(0,0,0,0.1)',
            '& .MuiAlert-message': { width: '100%', overflow: 'hidden' },
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'row', 
            alignItems: 'center', 
            gap: 3,
            width: '100%' 
          }}>
            {/* Text Content */}
            <Box sx={{ flexGrow: 1, display: 'flex', gap: 1, alignItems: 'baseline' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#6D28D9', whiteSpace: 'nowrap' }}>
                {content.title}
              </Typography>
              <Typography variant="caption" sx={{ color: '#4B5563', display: { xs: 'none', md: 'block' } }}>
                {content.message}
              </Typography>
            </Box>

            {/* Actions Row */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="contained"
                onClick={() => handleAction('accepted', toastMessages.cookiesAccepted)}
                sx={{
                  bgcolor: '#14B8A6',
                  color: 'white',
                  textTransform: 'none',
                  borderRadius: 0, // Removed border radius
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  '&:hover': { bgcolor: '#0D9488' },
                }}
              >
                Accept All
              </Button>

              <Button
                variant="outlined"
                onClick={() => handleAction('custom', "Custom preferences saved")}
                sx={{
                  borderColor: '#7C3AED',
                  color: '#7C3AED',
                  textTransform: 'none',
                  borderRadius: 0, // Removed border radius
                  whiteSpace: 'nowrap',
                  '&:hover': { bgcolor: 'rgba(124,58,237,0.05)', borderColor: '#6D28D9' },
                }}
              >
                Accept Custom
              </Button>

              <Button
                variant="outlined"
                onClick={() => handleAction('rejected', toastMessages.cookiesRejected)}
                sx={{
                  borderColor: '#E5E7EB',
                  color: '#4B5563',
                  textTransform: 'none',
                  borderRadius: 0, // Removed border radius
                  whiteSpace: 'nowrap',
                  '&:hover': { bgcolor: '#F3F4F6' },
                }}
              >
                Reject All
              </Button>
            </Box>
          </Box>
        </Alert>
      </Snackbar>

      {/* Standard Toast Notification */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" sx={{ bgcolor: '#14B8A6', color: 'white', borderRadius: 0 }}>
          {toastMessage}
        </Alert>
      </Snackbar>
    </>
  )
}