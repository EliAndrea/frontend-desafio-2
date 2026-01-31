import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1e88e5',
    },
    secondary: {
      main: '#ff7043',
    },
    background: {
      default: '#f4f6f8',
    },
  },
  typography: {
    fontFamily: ['"Poppins"', '"Segoe UI"', 'sans-serif'].join(','),
    h3: {
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.6,
    },
  },
})
