/**
 * BookingPage Component
 * Appointment booking form with validation, sections, and toast feedback
 * Uses MUI components with regex validation from siteContent.json
 */

import { useState } from 'react'
import {
  Box, Container, Typography, Paper, Grid, TextField, Button,
  FormControl, FormControlLabel, FormLabel, Radio, RadioGroup,
  Checkbox, FormGroup, Snackbar, Alert, Stepper, Step, StepLabel,
  Card, CardContent
} from '@mui/material'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import TopBar from '../components/TopBar.jsx'
import Footer from '../components/Footer.jsx'
import BackToTop from '../components/BackToTop.jsx'
import CookieConsent from '../components/CookieConsent.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useBooking, useValidation, useToastMessages } from '../hooks/useContent'
import { getIcon } from '../utils/icons.jsx'
import { gradients, shadows } from '../theme/theme.js'

export default function BookingPage() {
  const booking = useBooking()
  const validation = useValidation()
  const toastMessages = useToastMessages()

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    phone: '',
    email: '',
    medicare: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    firstVisit: '',
    interpreterLanguage: '',
    additionalNotes: '',
    // Checkboxes
    wheelchair: false,
    interpreter: false,
    extended: false,
    sensory: false,
    easyread: false,
    support: false,
    orientation: false,
    other: false,
  })

  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' })
  const [activeStep, setActiveStep] = useState(0)

  /**
   * Validate field value against regex pattern
   * @param {string} fieldId - Field identifier
   * @param {string} value - Field value
   * @param {string} validationType - Type of validation (name, email, phone, etc.)
   * @param {boolean} required - Whether field is required
   * @returns {string|null} Error message or null if valid
   */
  const validateField = (fieldId, value, validationType, required) => {
    // Check required
    if (required && (!value || value.trim() === '')) {
      return booking.form.validationMessages.required
    }

    // Skip validation if empty and not required
    if (!required && (!value || value.trim() === '')) {
      return null
    }

    // Get regex and validate
    const pattern = validation.regex[validationType]
    if (pattern && pattern !== 'none') {
      const regex = new RegExp(pattern)
      if (!regex.test(value)) {
        return booking.form.validationMessages[validationType] || validation.messages[`invalid${validationType.charAt(0).toUpperCase() + validationType.slice(1)}`]
      }
    }

    return null
  }

  /**
   * Handle field change
   */
  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear error when user types
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }))
    }
  }

  /**
   * Handle field blur - validate on blur
   */
  const handleBlur = (field, validationType, required) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const error = validateField(field, formData[field], validationType, required)
    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }))
    }
  }

  /**
   * Validate all fields in current step
   * @returns {boolean} Whether step is valid
   */
  const validateStep = () => {
    const currentSection = booking.form.sections[activeStep]
    const newErrors = {}
    let isValid = true

    // Validate regular fields
    if (currentSection.fields) {
      currentSection.fields.forEach((field) => {
        const error = validateField(field.id, formData[field.id], field.validation, field.required)
        if (error) {
          newErrors[field.id] = error
          isValid = false
        }
      })
    }

    // Validate radio group
    if (currentSection.radioGroup) {
      const radio = currentSection.radioGroup
      if (radio.required && !formData[radio.id]) {
        newErrors[radio.id] = booking.form.validationMessages.required
        isValid = false
      }
    }

    setErrors(newErrors)
    setTouched(Object.fromEntries(Object.keys(newErrors).map((k) => [k, true])))

    return isValid
  }

  /**
   * Handle next step
   */
  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prev) => Math.min(prev + 1, booking.form.sections.length - 1))
    } else {
      showToast(toastMessages.fieldError, 'error')
    }
  }

  /**
   * Handle back step
   */
  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0))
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

    if (validateStep()) {
      // Form is valid - show success
      showToast(toastMessages.appointmentBooked, 'success')

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        dob: '',
        phone: '',
        email: '',
        medicare: '',
        serviceType: '',
        preferredDate: '',
        preferredTime: '',
        firstVisit: '',
        interpreterLanguage: '',
        additionalNotes: '',
        wheelchair: false,
        interpreter: false,
        extended: false,
        sensory: false,
        easyread: false,
        support: false,
        orientation: false,
        other: false,
      })
      setActiveStep(0)
      setErrors({})
      setTouched({})
    } else {
      showToast(toastMessages.formError, 'error')
    }
  }

  /**
   * Render form field based on type
   */
  const renderField = (field) => {
    const isError = touched[field.id] && !!errors[field.id]
    const helperText = isError ? errors[field.id] : field.helperText || ''

    switch (field.type) {
      case 'select':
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

      case 'textarea':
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

      default:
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
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar />
      <Navbar />

      <Box component="main" id="main-content" sx={{ flex: 1 }}>
        <Breadcrumb items={booking.breadcrumb.items} />
        {/* <PageHeader title={booking.page.title} leadText={booking.page.leadText} /> */}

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
                src="/images/13.jpg"
                alt={booking.heroImageAlt}
                sx={{
                  width: '100%',
                  maxHeight: 300,
                  objectFit: 'cover',
                }}
              />
            </Paper>
          </Container>
        </Box>

        {/* Booking Form */}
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
              }}
            >
              {/* Stepper */}
              <Stepper
                activeStep={activeStep}
                sx={{
                  mb: 6,
                  '& .MuiStepLabel-label': { color: '#9CA3AF', fontWeight: 500 },
                  '& .Mui-active .MuiStepLabel-label': { color: '#6D28D9', fontWeight: 600 },
                  '& .Mui-completed .MuiStepLabel-label': { color: '#14B8A6', fontWeight: 500 },
                  '& .MuiStepIcon-root': { color: '#E5E7EB' },
                  '& .MuiStepIcon-root.Mui-active': { color: '#6D28D9' },
                  '& .MuiStepIcon-root.Mui-completed': { color: '#14B8A6' },
                }}
              >
                {booking.form.sections.map((section, index) => (
                  <Step key={index}>
                    <StepLabel>{section.title}</StepLabel>
                  </Step>
                ))}
              </Stepper>

              <form onSubmit={handleSubmit} noValidate>
                {/* Current Section */}
                <Box sx={{ mb: 4 }}>
                  {booking.form.sections[activeStep].fields && (
                    <Grid container spacing={3}>
                      {booking.form.sections[activeStep].fields.map((field) => (
                        <Grid size={{ xs: 12, md: field.type === 'textarea' ? 12 : 6 }} key={field.id}>
                          {renderField(field)}
                        </Grid>
                      ))}
                    </Grid>
                  )}

                  {/* Radio Group */}
                  {booking.form.sections[activeStep].radioGroup && (
                    <FormControl component="fieldset" sx={{ mt: 3 }}>
                      <FormLabel component="legend" sx={{ color: '#374151', fontWeight: 500 }}>
                        {booking.form.sections[activeStep].radioGroup.label}
                      </FormLabel>
                      <RadioGroup
                        name={booking.form.sections[activeStep].radioGroup.id}
                        value={formData[booking.form.sections[activeStep].radioGroup.id]}
                        onChange={handleChange(booking.form.sections[activeStep].radioGroup.id)}
                      >
                        {booking.form.sections[activeStep].radioGroup.options.map((option) => (
                          <FormControlLabel
                            key={option.value}
                            value={option.value}
                            control={<Radio sx={{ color: '#6D28D9', '&.Mui-checked': { color: '#6D28D9' } }} />}
                            label={option.label}
                            sx={{ color: '#4B5563' }}
                          />
                        ))}
                      </RadioGroup>
                    </FormControl>
                  )}

                  {/* Checkboxes */}
                  {booking.form.sections[activeStep].checkboxes && (
                    <Box sx={{ mt: 3 }}>
                      {booking.form.sections[activeStep].leadText && (
                        <Typography variant="body1" sx={{ color: '#4B5563', mb: 2 }}>
                          {booking.form.sections[activeStep].leadText}
                        </Typography>
                      )}
                      <FormLabel component="legend" sx={{ color: '#374151', mb: 2, fontWeight: 500 }}>
                        {booking.form.sections[activeStep].checkboxLabel}
                      </FormLabel>
                      <FormGroup>
                        <Grid container spacing={2}>
                          {booking.form.sections[activeStep].checkboxes.map((checkbox) => (
                            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={checkbox.id}>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    checked={formData[checkbox.id]}
                                    onChange={handleChange(checkbox.id)}
                                    sx={{ color: '#6D28D9', '&.Mui-checked': { color: '#6D28D9' } }}
                                  />
                                }
                                label={checkbox.label}
                                sx={{ color: '#4B5563' }}
                              />
                            </Grid>
                          ))}
                        </Grid>
                      </FormGroup>

                      {/* Conditional interpreter language field */}
                      {formData.interpreter && booking.form.sections[activeStep].conditionalField && (
                        <TextField
                          id={booking.form.sections[activeStep].conditionalField.id}
                          label={booking.form.sections[activeStep].conditionalField.label}
                          value={formData[booking.form.sections[activeStep].conditionalField.id]}
                          onChange={handleChange(booking.form.sections[activeStep].conditionalField.id)}
                          placeholder={booking.form.sections[activeStep].conditionalField.placeholder}
                          fullWidth
                          sx={{
                            mt: 2,
                            '& .MuiOutlinedInput-root': {
                              '& fieldset': { borderColor: '#E5E7EB' },
                              '&:hover fieldset': { borderColor: '#6D28D9' },
                              '&.Mui-focused fieldset': { borderColor: '#6D28D9' },
                            },
                            '& .MuiInputLabel-root': { color: '#6B7280' },
                            '& .MuiInputBase-input': { color: '#111827' },
                          }}
                        />
                      )}
                    </Box>
                  )}
                </Box>

                {/* Navigation Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 6 }}>
                  <Button
                    type="button"
                    onClick={handleBack}
                    disabled={activeStep === 0}
                    variant="outlined"
                    sx={{
                      borderColor: '#E5E7EB',
                      color: '#4B5563',
                      borderRadius: 9999,
                      px: 4,
                      '&:hover': { borderColor: '#6D28D9', bgcolor: 'rgba(109,40,217,0.05)' },
                      '&.Mui-disabled': { color: '#9CA3AF' },
                    }}
                  >
                    Back
                  </Button>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    {activeStep < booking.form.sections.length - 1 ? (
                      <Button
                        type="button"
                        onClick={handleNext}
                        variant="contained"
                        sx={{
                          bgcolor: '#6D28D9',
                          color: 'white',
                          fontWeight: 600,
                          borderRadius: 9999,
                          px: 4,
                          '&:hover': { bgcolor: '#5B21B6' },
                        }}
                      >
                        Next
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        variant="contained"
                        sx={{
                          bgcolor: '#6D28D9',
                          color: 'white',
                          fontWeight: 600,
                          borderRadius: 9999,
                          px: 4,
                          '&:hover': { bgcolor: '#5B21B6' },
                        }}
                      >
                        {booking.form.buttons.submit}
                      </Button>
                    )}
                  </Box>
                </Box>
              </form>
            </Paper>

            {/* What Happens Next Section */}
            <Box sx={{ mt: 10 }}>
              <Typography variant="h4" sx={{ color: '#111827', fontWeight: 700, mb: 6, textAlign: 'center' }}>
                {booking.whatHappensNext.title}
              </Typography>
              <Grid container spacing={4}>
                {booking.whatHappensNext.steps.map((step, index) => {
                  const IconComponent = getIcon(step.icon)
                  return (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          bgcolor: 'white',
                          border: '1px solid #E5E7EB',
                          borderRadius: 4,
                          height: '100%',
                          textAlign: 'center',
                          p: 3,
                          boxShadow: shadows.card,
                        }}
                      >
                        <Box sx={{ color: '#14B8A6', mb: 2 }}>
                          <IconComponent sx={{ fontSize: 40 }} />
                        </Box>
                        <Typography variant="h6" sx={{ color: '#111827', fontWeight: 600, mb: 2 }}>
                          {step.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#4B5563', lineHeight: 1.6 }}>
                          {step.description}
                        </Typography>
                      </Card>
                    </Grid>
                  )
                })}
              </Grid>
            </Box>

            {/* Help Cards */}
            <Box sx={{ mt: 10 }}>
              <Typography variant="h4" sx={{ color: '#111827', fontWeight: 700, mb: 6, textAlign: 'center' }}>
                {booking.helpCards.title}
              </Typography>
              <Grid container spacing={4}>
                {booking.helpCards.cards.map((card, index) => {
                  const IconComponent = getIcon(card.icon)
                  return (
                    <Grid size={{ xs: 12, md: 4 }} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          bgcolor: 'white',
                          border: '1px solid #E5E7EB',
                          borderRadius: 4,
                          height: '100%',
                          textAlign: 'center',
                          p: 4,
                          boxShadow: shadows.card,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: shadows.cardHover,
                          },
                        }}
                      >
                        <Box sx={{ color: '#6D28D9', mb: 2 }}>
                          <IconComponent sx={{ fontSize: 40 }} />
                        </Box>
                        <Typography variant="h6" sx={{ color: '#111827', fontWeight: 600, mb: 2 }}>
                          {card.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#4B5563', mb: 3, lineHeight: 1.6 }}>
                          {card.description}
                        </Typography>
                        <Button
                          variant="outlined"
                          size="small"
                          sx={{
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
                          {card.action}
                        </Button>
                      </Card>
                    </Grid>
                  )
                })}
              </Grid>
            </Box>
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
