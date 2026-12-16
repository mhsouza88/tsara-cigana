import type { Components, Theme } from '@mui/material/styles'

export const controls: Components<Theme> = {
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: { borderRadius: 30, minHeight: 44 },
      contained: ({ theme }) => ({
        background: 'linear-gradient(#ffda9d,#f4b879)',
        boxShadow: '0 5px 26px #fa9b451a',
        padding: theme.spacing(1.75, 3.25),
        fontSize: '0.9375rem',
        lineHeight: 1.35,
        '&:hover': { background: '#ffdaa2' },
        '&.Mui-disabled': {
          color: theme.palette.primary.contrastText,
          opacity: 0.65,
        },
        [theme.breakpoints.down('md')]: {
          padding: theme.spacing(1.25, 1.75),
          fontSize: '0.875rem',
        },
      }),
    },
  },
  MuiToggleButtonGroup: {
    styleOverrides: {
      root: ({ theme }) => ({
        background: '#160f21',
        border: '1px solid #634254',
        padding: theme.spacing(0.5),
        borderRadius: 32,
        maxWidth: '100%',
        '& .MuiToggleButton-root': {
          margin: 0,
          border: 0,
          borderRadius: 28,
          fontSize: '0.875rem',
          fontWeight: 400,
          lineHeight: 1.3,
          color: '#e3cfdf',
          padding: theme.spacing(1.375, 2),
          '&.Mui-selected, &.Mui-selected:hover': {
            background: '#f8cd91',
            color: '#32152b',
            fontWeight: 700,
          },
          '&:hover': { boxShadow: 'inset 0 0 0 1px #d5a66e' },
          [theme.breakpoints.down('md')]: { padding: theme.spacing(1.25, 1.5) },
          [theme.breakpoints.down(360)]: { paddingInline: theme.spacing(1) },
        },
      }),
    },
  },
  MuiChip: {
    styleOverrides: {
      root: ({ theme }) => ({
        minHeight: 36,
        borderRadius: 24,
        fontSize: theme.typography.body2.fontSize,
        '&.MuiChip-colorDefault': { background: '#40283e', color: '#ffd6ac' },
        '&.MuiChip-clickable:hover': { boxShadow: 'inset 0 0 0 1px #e3b78c' },
        '&.MuiChip-colorPrimary': {
          background: '#fed193',
          color: theme.palette.primary.contrastText,
        },
      }),
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: { background: '#271b32', '& fieldset': { borderColor: '#60445b' } },
      input: ({ theme }) => ({ padding: theme.spacing(1.5, 2) }),
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: { '&.Mui-selected': { background: '#49304a', color: '#ffda9c' } },
    },
  },
  MuiSwitch: {
    styleOverrides: {
      track: {
        backgroundColor: '#4a3654',
        border: '1px solid #98718a',
        opacity: 1,
      },
      switchBase: {
        color: '#f9ecdb',
        '&.Mui-checked': {
          color: '#3a1534',
          '& + .MuiSwitch-track': { backgroundColor: '#f9c781', opacity: 1 },
        },
      },
    },
  },
}
