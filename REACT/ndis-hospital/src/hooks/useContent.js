/**
 * useContent Hook
 * Centralized content loader from siteContent.json
 * Provides access to all site content from a single source
 */

import content from '../content/siteContent.json'

export function useContent() {
  return content
}

export function useSite() {
  return content.site
}

export function useNavigation() {
  return content.navigation
}

export function useHome() {
  return content.home
}

export function useServices() {
  return content.services
}

export function useAccessibility() {
  return content.accessibility
}

export function useBooking() {
  return content.booking
}

export function useContact() {
  return content.contact
}

export function useFooter() {
  return content.footer
}

export function useValidation() {
  return content.validation
}

export function useToastMessages() {
  return content.toastMessages
}

export function useCookieConsent() {
  return content.cookieConsent
}
