/**
 * Navbar Component
 * Sticky navigation header with violet gradient background
 * Uses centralized navigation content from siteContent.json
 */

import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import MenuIcon from '@mui/icons-material/Menu'
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material'
import { useNavigation, useSite } from '../hooks/useContent'
import { gradients } from '../theme/theme.js'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigation = useNavigation()
  const site = useSite()

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: gradients.violet,
        color: 'white',
        borderBottom: 'none',
        width: '100%',
        left: 0,
        top: 0,
        borderRadius: 0,
        margin: 0,
      }}
    >
      <Toolbar sx={{ width: '100%', px: { xs: 2, md: 4 } }}>
        {/* Logo / Brand */}
        <Box
          component={NavLink}
          to="/"
          sx={{
            textDecoration: 'none',
            color: 'inherit',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography sx={{ fontWeight: 700, color: 'white', fontSize: '1.25rem' }}>
            {site.logoIcon} {site.name}
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
          {navigation.links.map((link) => (
            <Button
              key={link.path}
              component={NavLink}
              to={link.path}
              sx={{
                borderRadius:0,
                textTransform: 'none',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.9)',
                px: 2,
                py: 1,
                
                '&.active': {
                  color: 'white',
                  bgcolor: 'rgba(255,255,255,0.2)',
                },
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.15)',
                },
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>

        {/* CTA Button - Desktop */}
        <Button
          component={NavLink}
          to="/booking"
          sx={{
            display: { xs: 'none', md: 'flex' },
            ml: 2,
            bgcolor: '#14B8A6',
            color: 'white',
            fontWeight: 600,
            borderRadius: 0,
            px: 3,
            '&:hover': {
              bgcolor: '#0D9488',
            },
          }}
        >
          Book Now
        </Button>

        {/* Mobile Menu Button */}
        <IconButton
          onClick={() => setMobileOpen(true)}
          sx={{
            display: { xs: 'inline-flex', md: 'none' },
            ml: 1,
            color: 'white',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
          }}
          aria-label={navigation.menuButtonLabel}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            bgcolor: '#F9FAFB',
            borderLeft: '1px solid #E5E7EB',
            width: 280,
          },
        }}
      >
        <Box sx={{ pt: 2 }} role="presentation">
          <Box sx={{ px: 3, pb: 2, borderBottom: '1px solid #E5E7EB' }}>
            <Typography sx={{ fontWeight: 700, color: '#6D28D9', fontSize: '1.25rem' }}>
              {site.name}
            </Typography>
          </Box>
          <List>
            {navigation.links.map((link) => (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    color: '#4B5563',
                    '&.active': {
                      color: '#6D28D9',
                      bgcolor: 'rgba(109,40,217,0.08)',
                    },
                    '&:hover': {
                      bgcolor: 'rgba(109,40,217,0.05)',
                    },
                  }}
                >
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding sx={{ mt: 2, px: 2 }}>
              <Button
                component={NavLink}
                to="/booking"
                onClick={() => setMobileOpen(false)}
                fullWidth
                sx={{
                  bgcolor: '#14B8A6',
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: 9999,
                  py: 1,
                  '&:hover': {
                    bgcolor: '#0D9488',
                  },
                }}
              >
                Book Now
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}
