import { createTheme } from "@mui/material/styles";

// The Material UI theme. Ink text by day and ivory text by night, set large,
// straight onto the scene.
const ink = "#2a1a2e";
const ivory = "#fff6ea";

export const theme = createTheme({
  palette: {
    primary: { main: ink, contrastText: ivory },
    secondary: { main: "#ffc861", contrastText: ink },
    text: { primary: ink, secondary: "#5e4a5c" },
    background: { default: "#e79a7d", paper: ivory },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: '"Schibsted Grotesk", system-ui, sans-serif',
    fontSize: 15,
    h1: { fontFamily: "Marcellus, serif", fontSize: "clamp(4.6rem, 13vw, 11.5rem)", lineHeight: 0.86, letterSpacing: "-0.035em" },
    h2: { fontFamily: "Marcellus, serif", fontSize: "clamp(3rem, 6.2vw, 6.4rem)", lineHeight: 0.98, letterSpacing: "-0.025em", textWrap: "balance" },
    h3: { fontFamily: "Marcellus, serif", fontSize: "clamp(1.9rem, 2.9vw, 2.9rem)", lineHeight: 1.1 },
    subtitle1: { fontSize: "clamp(1.4rem, 1.95vw, 1.95rem)", lineHeight: 1.35, fontWeight: 500 },
    body1: { fontSize: "clamp(1.2rem, 1.45vw, 1.5rem)", lineHeight: 1.45 },
    button: { textTransform: "none", fontWeight: 650, fontSize: "1.15rem" },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, padding: "10px 24px", minHeight: 44 } },
    },
  },
});
