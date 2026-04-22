/**
 * ContactPage Component
 * Contact page with emergency banner, contact methods, map, form, and department contacts
 * Uses MUI components with form validation and toast feedback
 */

import { useState, useRef } from 'react'
import {
  Box, Container, Typography, Paper, Grid, TextField, Button,
  Card, CardContent, Snackbar, Alert, Link
} from '@mui/material'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import EmailIcon from '@mui/icons-material/Email'
import WarningIcon from '@mui/icons-material/Warning'
import Navbar from '../components/Navbar.jsx'
import TopBar from '../components/TopBar.jsx'
import Footer from '../components/Footer.jsx'
import BackToTop from '../components/BackToTop.jsx'
import CookieConsent from '../components/CookieConsent.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import Callout from '../components/Callout.jsx'
import { useContact, useValidation, useToastMessages, useSite } from '../hooks/useContent'
import { getIcon } from '../utils/icons.jsx'
import { gradients, shadows } from '../theme/theme.js'

export default function ContactPage() {
  const contact = useContact()
  const site = useSite()
  const validation = useValidation()
  const toastMessages = useToastMessages()
  const mapRef = useRef(null)

  // Form state
  const [formData, setFormData] = useState({
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    contactTopic: '',
    contactMessage: '',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' })

  /**
   * Validate field value against regex pattern
   */
  const validateField = (fieldId, value, validationType, required) => {
    if (required && (!value || value.trim() === '')) {
      return contact.contactForm.validationMessages.required
    }
    if (!required && (!value || value.trim() === '')) {
      return null
    }
    const pattern = validation.regex[validationType]
    if (pattern && pattern !== 'none') {
      const regex = new RegExp(pattern)
      if (!regex.test(value)) {
        return contact.contactForm.validationMessages[validationType]
      }
    }
    return null
  }

  /**
   * Handle field change
   */
  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }))
    }
  }

  /**
   * Handle field blur
   */
  const handleBlur = (field, validationType, required) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const error = validateField(field, formData[field], validationType, required)
    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }))
    }
  }

  /**
   * Show toast notification
   */
  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity })
  }

  /**
   * Close toast notification
   */
  const handleCloseToast = () => {
    setToast((prev) => ({ ...prev, open: false }))
  }

  /**
   * Handle form submission
   */
  const handleSubmit = (event) => {
    event.preventDefault()

    // Validate all fields
    const newErrors = {}
    let isValid = true

    contact.contactForm.fields.forEach((field) => {
      const error = validateField(field.id, formData[field.id], field.validation, field.required)
      if (error) {
        newErrors[field.id] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    setTouched(Object.fromEntries(Object.keys(newErrors).map((k) => [k, true])))

    if (isValid) {
      showToast(toastMessages.messageSent, 'success')
      // Reset form
      setFormData({
        contactName: '',
        contactEmail: '',
        contactPhone: '',
        contactTopic: '',
        contactMessage: '',
      })
      setTouched({})
    } else {
      showToast(toastMessages.fieldError, 'error')
    }
  }

  /**
   * Scroll to map section
   */
  const scrollToMap = () => {
    mapRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  /**
   * Render form field
   */
  const renderField = (field) => {
    const isError = touched[field.id] && !!errors[field.id]
    const helperText = isError ? errors[field.id] : ''

    if (field.type === 'select') {
      return (
        <TextField
          key={field.id}
          id={field.id}
          name={field.id}
          label={field.label}
          value={formData[field.id]}
          onChange={handleChange(field.id)}
          onBlur={handleBlur(field.id, field.validation, field.required)}
          error={isError}
          helperText={helperText}
          required={field.required}
          fullWidth
          select
          SelectProps={{ native: true }}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#E5E7EB' },
              '&:hover fieldset': { borderColor: '#6D28D9' },
              '&.Mui-focused fieldset': { borderColor: '#6D28D9' },
            },
            '& .MuiInputLabel-root': { color: '#6B7280' },
            '& .MuiInputBase-input': { color: '#111827' },
          }}
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
      )
    }

    if (field.type === 'textarea') {
      return (
        <TextField
          key={field.id}
          id={field.id}
          name={field.id}
          label={field.label}
          value={formData[field.id]}
          onChange={handleChange(field.id)}
          onBlur={handleBlur(field.id, field.validation, field.required)}
          error={isError}
          helperText={helperText}
          required={field.required}
          fullWidth
          multiline
          rows={field.rows || 4}
          placeholder={field.placeholder}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#E5E7EB' },
              '&:hover fieldset': { borderColor: '#6D28D9' },
              '&.Mui-focused fieldset': { borderColor: '#6D28D9' },
            },
            '& .MuiInputLabel-root': { color: '#6B7280' },
            '& .MuiInputBase-input': { color: '#111827' },
          }}
        />
      )
    }

    return (
      <TextField
        key={field.id}
        id={field.id}
        name={field.id}
        label={field.label}
        type={field.type}
        value={formData[field.id]}
        onChange={handleChange(field.id)}
        onBlur={handleBlur(field.id, field.validation, field.required)}
        error={isError}
        helperText={helperText}
        required={field.required}
        fullWidth
        placeholder={field.placeholder}
        sx={{
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: '#E5E7EB' },
            '&:hover fieldset': { borderColor: '#6D28D9' },
            '&.Mui-focused fieldset': { borderColor: '#6D28D9' },
          },
          '& .MuiInputLabel-root': { color: '#6B7280' },
          '& .MuiInputBase-input': { color: '#111827' },
        }}
      />
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar />
      <Navbar />

      <Box component="main" id="main-content" sx={{ flex: 1 }}>
        <Breadcrumb items={contact.breadcrumb.items} />
        {/* <PageHeader title={contact.page.title} leadText={contact.page.leadText} /> */}

        {/* Emergency Banner */}
        <Box sx={{ bgcolor: '#F9FAFB', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Callout
              type="warning"
              title={contact.emergencyBanner.title}
              message={contact.emergencyBanner.message}
            />
          </Container>
        </Box>

        {/* Contact Methods Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F9FAFB' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 8, textAlign: 'center' }}>
              {contact.contactMethods.title}
            </Typography>

            <Grid container spacing={3}>
              {/* Phone Card */}
              <Grid size={{ xs: 12, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    bgcolor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: 4,
                    height: '100%',
                    boxShadow: shadows.card,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Top gradient strip */}
                  <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: gradients.cardHeader }} />
                  <CardContent sx={{ p: 4, pt: 5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Box sx={{ color: '#6D28D9' }}>
                        <PhoneIcon sx={{ fontSize: 32 }} />
                      </Box>
                      <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700 }}>
                        {contact.contactMethods.cards[0].title}
                      </Typography>
                    </Box>
                    <Typography
                      variant="h5"
                      sx={{ color: '#6D28D9', fontWeight: 700, mb: 3, letterSpacing: 1 }}
                    >
                      {contact.contactMethods.cards[0].phone}
                    </Typography>
                    {contact.contactMethods.cards[0].details.map((detail, i) => (
                      <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6B7280' }}>
                          {detail.label}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#111827' }}>
                          {detail.value}
                        </Typography>
                      </Box>
                    ))}
                    <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #E5E7EB' }}>
                      {contact.contactMethods.cards[0].hours.map((hour, i) => (
                        <Typography key={i} variant="body2" sx={{ color: '#4B5563', mb: 0.5 }}>
                          {hour}
                        </Typography>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* Visit Card */}
              <Grid size={{ xs: 12, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    bgcolor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: 4,
                    height: '100%',
                    boxShadow: shadows.card,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Top gradient strip */}
                  <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: gradients.cardHeader }} />
                  <CardContent sx={{ p: 4, pt: 5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Box sx={{ color: '#6D28D9' }}>
                        <LocationOnIcon sx={{ fontSize: 32 }} />
                      </Box>
                      <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700 }}>
                        {contact.contactMethods.cards[1].title}
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 3 }}>
                      {contact.contactMethods.cards[1].address.map((line, i) => (
                        <Typography key={i} variant="body1" sx={{ color: '#4B5563' }}>
                          {line}
                        </Typography>
                      ))}
                    </Box>
                    {contact.contactMethods.cards[1].details.map((detail, i) => (
                      <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6B7280' }}>
                          {detail.label}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#111827' }}>
                          {detail.value}
                        </Typography>
                      </Box>
                    ))}
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={scrollToMap}
                      sx={{
                        mt: 3,
                        borderColor: '#E5E7EB',
                        color: '#6D28D9',
                        textTransform: 'none',
                        borderRadius: 9999,
                        px: 3,
                        '&:hover': {
                          borderColor: '#6D28D9',
                          bgcolor: 'rgba(109,40,217,0.05)',
                        },
                      }}
                    >
                      {contact.contactMethods.cards[1].button.text}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* Email Card */}
              <Grid size={{ xs: 12, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    bgcolor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: 4,
                    height: '100%',
                    boxShadow: shadows.card,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Top gradient strip */}
                  <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: gradients.cardHeader }} />
                  <CardContent sx={{ p: 4, pt: 5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Box sx={{ color: '#6D28D9' }}>
                        <EmailIcon sx={{ fontSize: 32 }} />
                      </Box>
                      <Typography variant="h6" sx={{ color: '#111827', fontWeight: 700 }}>
                        {contact.contactMethods.cards[2].title}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {contact.contactMethods.cards[2].emails.map((email, i) => (
                        <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: '#6B7280' }}>
                            {email.label}
                          </Typography>
                          <Link
                            href={`mailto:${email.address}`}
                            sx={{
                              color: '#6D28D9',
                              textDecoration: 'none',
                              fontSize: '14px',
                              '&:hover': { textDecoration: 'underline' },
                            }}
                          >
                            {email.address}
                          </Link>
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Map Section */}
        <Box ref={mapRef} sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F3E8FF' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 2, textAlign: 'center' }}>
              {contact.map.title}
            </Typography>
            <Typography variant="body1" sx={{ color: '#4B5563', mb: 8, textAlign: 'center' }}>
              {contact.map.subtitle}
            </Typography>

            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid #E5E7EB',
                position: 'relative',
                boxShadow: shadows.card,
              }}
            >
              {/* Simulated Map - using placeholder with directions overlay */}
              <Box
                sx={{
                  height: { xs: 300, md: 450 },
                  bgcolor: '#F9FAFB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  backgroundImage: 'url(/images/3.jpg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: 'rgba(109,40,217,0.85)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                  }}
                >
                  <LocationOnIcon sx={{ fontSize: 64, color: 'white' }} />
                  <Typography variant="h6" sx={{ color: 'white', textAlign: 'center' }}>
                    {contact.map.address}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', textAlign: 'center' }}>
                    {contact.map.nearby}
                  </Typography>
                  <Button
                    variant="contained"
                    component="a"
                    href={site.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<LocationOnIcon />}
                    sx={{
                      mt: 2,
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
                    {contact.map.button.text}
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Container>
        </Box>

        {/* Contact Form Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#F9FAFB' }}>
          <Container maxWidth="lg">
            <Paper
              elevation={0}
              sx={{
                bgcolor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: 4,
                p: { xs: 3, md: 6 },
                boxShadow: shadows.card,
                maxWidth: 800,
                mx: 'auto',
              }}
            >
              <Typography variant="h4" sx={{ color: '#111827', fontWeight: 700, mb: 2, textAlign: 'center' }}>
                {contact.contactForm.title}
              </Typography>
              <Typography variant="body1" sx={{ color: '#4B5563', mb: 6, textAlign: 'center' }}>
                {contact.contactForm.subtitle}
              </Typography>

              <form onSubmit={handleSubmit} noValidate>
                <Grid container spacing={3}>
                  {contact.contactForm.fields.map((field) => (
                    <Grid size={{ xs: 12, md: field.type === 'textarea' ? 12 : 6 }} key={field.id}>
                      {renderField(field)}
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ mt: 6, textAlign: 'center' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{
                      bgcolor: '#6D28D9',
                      color: 'white',
                      fontWeight: 600,
                      px: 6,
                      py: 1.5,
                      borderRadius: 9999,
                      boxShadow: '0 4px 14px rgba(109,40,217,0.4)',
                      '&:hover': {
                        bgcolor: '#5B21B6',
                      },
                    }}
                  >
                    {contact.contactForm.submitButton}
                  </Button>
                </Box>
              </form>
            </Paper>
          </Container>
        </Box>

        {/* Departments Section */}
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ color: '#111827', fontWeight: 700, mb: 8, textAlign: 'center' }}>
              {contact.departments.title}
            </Typography>

            <Grid container spacing={4}>
              {contact.departments.items.map((dept, index) => {
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                    <Card
                      elevation={0}
                      sx={{
                        bgcolor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: 4,
                        height: '100%',
                        boxShadow: shadows.card,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: shadows.cardHover,
                        },
                      }}
                    >
                      <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" sx={{ color: '#6D28D9', fontWeight: 600, mb: 2 }}>
                          {dept.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#4B5563', mb: 3, lineHeight: 1.6 }}>
                          {dept.description}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <PhoneIcon sx={{ fontSize: 16, color: '#6B7280' }} />
                          <Typography variant="body2" sx={{ color: '#111827', fontSize: '12px' }}>
                            {dept.phone}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <EmailIcon sx={{ fontSize: 16, color: '#6B7280' }} />
                          <Link
                            href={`mailto:${dept.email}`}
                            sx={{
                              color: '#6D28D9',
                              textDecoration: 'none',
                              fontSize: '12px',
                              '&:hover': { textDecoration: 'underline' },
                            }}
                          >
                            {dept.email}
                          </Link>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                )
              })}
            </Grid>
          </Container>
        </Box>
      </Box>

      <Footer />
      <BackToTop />
      <CookieConsent />

      {/* Toast Notification */}
      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseToast}
          severity={toast.severity}
          sx={{
            bgcolor: toast.severity === 'success' ? '#6D28D9' : '#DC2626',
            color: 'white',
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}
