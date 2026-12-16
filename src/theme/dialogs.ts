import type { Components, Theme } from '@mui/material/styles'

export const dialogs: Components<Theme> = {
  MuiDialog: {
    defaultProps: { fullWidth: true },
    styleOverrides: {
      root: { '& .MuiBackdrop-root': { background: '#090512d9' } },
      paper: ({ theme }) => ({
        margin: theme.spacing(1.5),
        width: '94%',
        maxHeight: '90dvh',
        background: 'linear-gradient(130deg,#3a2039,#1c1529)',
        color: '#fff1de',
        border: '1px solid #aa785c',
        borderRadius: 24,
        '&.MuiDialog-paperWidthSm': { maxWidth: 635 },
        '&.MuiDialog-paperWidthXs': { maxWidth: 460 },
        '&.MuiDialog-paperWidthMd': { maxWidth: 910 },
        '& .MuiDialogContent-root': {
          padding: theme.spacing(2.5, 4, 4),
          [theme.breakpoints.down('md')]: { padding: theme.spacing(2.5) },
        },
        '& .MuiDialogTitle-root + .MuiDialogContent-root': { paddingTop: 0 },
      }),
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...theme.typography.h2,
        padding: theme.spacing(3.5, 4, 2),
        [theme.breakpoints.down('md')]: { padding: theme.spacing(2.5) },
      }),
    },
  },
  MuiDialogContent: {
    styleOverrides: {
      root: ({ theme }) => ({ '& p': { color: theme.palette.text.secondary } }),
    },
  },
}
