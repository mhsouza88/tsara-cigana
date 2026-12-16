import { controls } from '@/theme/controls'
import { dialogs } from '@/theme/dialogs'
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
      fontSize: 'clamp(2.25rem,3.5vw,4.0625rem)',
    },
    h2: {
      fontFamily: '"Playfair Display",Georgia,serif',
      fontSize: 'clamp(1.6875rem,4vw,2.25rem)',
    },
    h3: { fontFamily: '"Playfair Display",Georgia,serif', fontSize: '1.45rem' },
    body1: { lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    ...controls,
    ...dialogs,
    MuiCssBaseline: {
      styleOverrides: `
 @font-face{font-family:'DM Sans';src:url('${import.meta.env.BASE_URL}fonts/dm-sans.woff');font-display:swap}
 @font-face{font-family:'Playfair Display';src:url('${import.meta.env.BASE_URL}fonts/playfair-display.woff');font-display:swap}
 :root{
 --sky-rose:#421a36;
 --sky-plum:#321b3e;
 --bar-surface:#130f20ed;
 --muted-link:#cfc2d3;
 --footer-tone:#b4a5be;
 --footer-link:#efc48b;
 --frame-line:#b57c55;
 --frame-fill:#291326;
 --frame-shadow:0 24px 52px #09031288;
 --card-shadow:-6px 6px 8px #0e071cc9;
 --spread-shadow:0 4px 5px #100718b0;
 --panel-inset:#170f2399;
 --daily-fill:#26192e;
 --daily-line:#865862;
 --list-line:#453047;
 --list-fill:#271b32;
 --control-line:#60445b;
 --language-tone:#ffdbab;
 }
 body{overflow-wrap:anywhere}
 `,
    },
  },
})
