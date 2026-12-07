import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#79354e', contrastText: '#ffffff' },
        background: { default: '#f8f1e6', paper: '#fff9f0' },
        text: { primary: '#37212b', secondary: '#624450' },
        divider: '#d9c3b6',
      },
    },
    dark: {
      palette: {
        primary: { main: '#f1a9bf', contrastText: '#3d1728' },
        background: { default: '#20161c', paper: '#2d2028' },
        text: { primary: '#ffefe5', secondary: '#dcc0c6' },
        divider: '#745761',
      },
    },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'system-ui, sans-serif',
    h1: {
      fontFamily: 'Baskerville, Georgia, serif',
      fontSize: 'clamp(2.2rem, 6vw, 4rem)',
    },
    h2: {
      fontFamily: 'Baskerville, Georgia, serif',
      fontSize: 'clamp(1.65rem, 4vw, 2.5rem)',
    },
    h3: { fontFamily: 'Baskerville, Georgia, serif', fontSize: '1.35rem' },
    button: { textTransform: 'none', fontWeight: 650 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
})
