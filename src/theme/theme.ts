import { createTheme } from '@mui/material/styles'
export const theme = createTheme({
  cssVariables: true,
  breakpoints: { values: { xs: 0, sm: 600, md: 801, lg: 1200, xl: 1536 } },
  palette: {
    mode: 'dark',
    primary: { main: '#ffce86', contrastText: '#351730' },
    background: { default: '#120e20', paper: '#261a30' },
    text: { primary: '#fff2df', secondary: '#d6c8da' },
    divider: '#674659',
    secondary: { main: '#482638' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"DM Sans",system-ui,sans-serif',
    h1: {
      fontFamily: '"Playfair Display",Georgia,serif',
      fontSize: 'clamp(2rem,3.5vw,3.8rem)',
    },
    h2: {
      fontFamily: '"Playfair Display",Georgia,serif',
      fontSize: 'clamp(1.7rem,3vw,2.7rem)',
    },
    h3: { fontFamily: '"Playfair Display",Georgia,serif', fontSize: '1.45rem' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: theme.spacing(4),
          minHeight: 44,
        }),
      },
    },
    MuiDialog: {
      defaultProps: { fullWidth: true },
      styleOverrides: {
        paper: ({ theme }) => ({
          margin: theme.spacing(1.5),
          width: 'min(94%,100%)',
          border: '1px solid ' + theme.palette.divider,
          maxHeight: '92dvh',
        }),
      },
    },
    MuiCssBaseline: {
      styleOverrides: `
 @font-face{font-family:'DM Sans';src:url('${import.meta.env.BASE_URL}fonts/dm-sans.woff');font-display:swap}
 @font-face{font-family:'Playfair Display';src:url('${import.meta.env.BASE_URL}fonts/playfair-display.woff');font-display:swap}
 body{overflow-wrap:anywhere}
 `,
    },
  },
})
