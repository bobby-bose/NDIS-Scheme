/**
 * useFormValidation Hook
 * Provides form validation with regex patterns from content file
 * Returns validation functions and error messages
 */

import { useState, useCallback } from 'react'
import { useValidation } from './useContent'

/**
 * Validates a single field value against a validation type
 * @param {string} value - Field value to validate
 * @param {string} validationType - Type of validation (name, email, phone, medicare, none)
 * @param {boolean} required - Whether field is required
 * @param {Object} validationConfig - Validation configuration from content
 * @returns {string|null} Error message or null if valid
 */
export function validateField(value, validationType, required, validationConfig) {
  // Check required
  if (required && (!value || value.trim() === '')) {
    return validationConfig.messages.required
  }

  // If not required and empty, skip further validation
  if (!required && (!value || value.trim() === '')) {
    return null
  }

  // Get regex pattern
  const pattern = validationConfig.regex[validationType]
  if (!pattern || pattern === 'none') {
    return null
  }

  // Test against regex
  const regex = new RegExp(pattern)
  if (!regex.test(value)) {
    return validationConfig.messages[`invalid${validationType.charAt(0).toUpperCase() + validationType.slice(1)}`] 
      || validationConfig.messages.required
  }

  return null
}

/**
 * Hook for form validation
 * @param {Object} initialValues - Initial form values
 * @returns {Object} Validation state and functions
 */
export function useFormValidation(initialValues = {}) {
  const validationConfig = useValidation()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  /**
   * Validate a single field
   * @param {string} fieldName - Name of the field
   * @param {string} value - Value to validate
   * @param {Object} fieldConfig - Field configuration from content
   * @returns {string|null} Error message or null
   */
  const validateFieldValue = useCallback((fieldName, value, fieldConfig) => {
    const error = validateField(
      value,
      fieldConfig.validation || 'none',
      fieldConfig.required,
      validationConfig
    )
    return error
  }, [validationConfig])

  /**
   * Validate all fields in a form section
   * @param {Array} fields - Field configurations
   * @param {Object} currentValues - Current form values
   * @returns {Object} Object with field names as keys and error messages as values
   */
  const validateAllFields = useCallback((fields, currentValues) => {
    const newErrors = {}
    
    fields.forEach(field => {
      const value = currentValues[field.id] || ''
      const error = validateFieldValue(field.id, value, field)
      if (error) {
        newErrors[field.id] = error
      }
    })

    return newErrors
  }, [validateFieldValue])

  /**
   * Handle field change
   * @param {string} fieldName - Field name
   * @param {string} value - New value
   */
  const handleChange = useCallback((fieldName, value) => {
    setValues(prev => ({ ...prev, [fieldName]: value }))
    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => ({ ...prev, [fieldName]: null }))
    }
  }, [errors])

  /**
   * Handle field blur - validate on blur
   * @param {string} fieldName - Field name
   * @param {string} value - Field value
   * @param {Object} fieldConfig - Field configuration
   */
  const handleBlur = useCallback((fieldName, value, fieldConfig) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }))
    const error = validateFieldValue(fieldName, value, fieldConfig)
    setErrors(prev => ({ ...prev, [fieldName]: error }))
  }, [validateFieldValue])

  /**
   * Check if form is valid
   * @param {Array} fields - Field configurations
   * @returns {boolean}
   */
  const isFormValid = useCallback((fields) => {
    const newErrors = validateAllFields(fields, values)
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [values, validateAllFields])

  /**
   * Reset form
   */
  const resetForm = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    isFormValid,
    validateAllFields,
    resetForm,
    setValues,
  }
}

export default useFormValidation
