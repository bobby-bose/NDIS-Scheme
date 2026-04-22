/**
 * Icon Mapping Utility
 * Maps icon keys from siteContent.json to MUI Icon components
 * All icons are centralized here for consistency
 */

import HomeIcon from '@mui/icons-material/Home'
import MedicalServicesIcon from '@mui/icons-material/MedicalServices'
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import StethoscopeIcon from '@mui/icons-material/Healing'
import PsychologyIcon from '@mui/icons-material/Psychology'
import HandshakeIcon from '@mui/icons-material/Handshake'
import DoorFrontIcon from '@mui/icons-material/DoorFront'
import WcIcon from '@mui/icons-material/Wc'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
import LightbulbIcon from '@mui/icons-material/Lightbulb'
import HeadphonesIcon from '@mui/icons-material/Headphones'
import WeekendIcon from '@mui/icons-material/Weekend'
import LocalFloristIcon from '@mui/icons-material/LocalFlorist'
import ThermostatIcon from '@mui/icons-material/Thermostat'
import TimerIcon from '@mui/icons-material/Timer'
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk'
import ListAltIcon from '@mui/icons-material/ListAlt'
import PanToolIcon from '@mui/icons-material/PanTool'
import DescriptionIcon from '@mui/icons-material/Description'
import ChatIcon from '@mui/icons-material/Chat'
import LanguageIcon from '@mui/icons-material/Language'
import SmartphoneIcon from '@mui/icons-material/Smartphone'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import NotificationsIcon from '@mui/icons-material/Notifications'
import CheckIcon from '@mui/icons-material/Check'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import YouTubeIcon from '@mui/icons-material/YouTube'
import WarningIcon from '@mui/icons-material/Warning'
import InfoIcon from '@mui/icons-material/Info'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import CookieIcon from '@mui/icons-material/Cookie'

/**
 * Icon mapping object
 * Keys match icon names in siteContent.json
 */
export const iconMap = {
  home: HomeIcon,
  services: MedicalServicesIcon,
  accessibility: AccessibilityNewIcon,
  calendar: CalendarTodayIcon,
  phone: PhoneIcon,
  email: EmailIcon,
  location: LocationOnIcon,
  stethoscope: StethoscopeIcon,
  brain: PsychologyIcon,
  handshake: HandshakeIcon,
  door: DoorFrontIcon,
  restroom: WcIcon,
  eye: VisibilityIcon,
  volume: VolumeUpIcon,
  lightbulb: LightbulbIcon,
  headphones: HeadphonesIcon,
  sofa: WeekendIcon,
  flower: LocalFloristIcon,
  thermometer: ThermostatIcon,
  timer: TimerIcon,
  walk: DirectionsWalkIcon,
  list: ListAltIcon,
  hand: PanToolIcon,
  document: DescriptionIcon,
  chat: ChatIcon,
  globe: LanguageIcon,
  smartphone: SmartphoneIcon,
  headphones2: HeadphonesIcon,
  check: CheckIcon,
  bell: NotificationsIcon,
  checkcircle: CheckCircleIcon,
  facebook: FacebookIcon,
  twitter: TwitterIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  warning: WarningIcon,
  info: InfoIcon,
  alert: WarningIcon,
  arrow: ArrowForwardIcon,
  arrowup: KeyboardArrowUpIcon,
  menu: MenuIcon,
  close: CloseIcon,
  cookie: CookieIcon,
  hospital: MedicalServicesIcon,
}

/**
 * Get icon component by key
 * @param {string} key - Icon key from siteContent.json
 * @returns {React.ComponentType} MUI Icon component
 */
export function getIcon(key) {
  const IconComponent = iconMap[key] || InfoIcon
  return IconComponent
}

/**
 * Render icon by key with optional props
 * @param {string} key - Icon key
 * @param {Object} props - Props to pass to icon
 * @returns {React.ReactElement}
 */
export function renderIcon(key, props = {}) {
  const IconComponent = getIcon(key)
  return <IconComponent {...props} />
}
