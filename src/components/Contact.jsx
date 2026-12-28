import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { contacts } from "../data.js";
import { SceneWindow } from "./Section.jsx";

export default function Contact() {
  const [email, ...others] = contacts;
  return (
    <Box
      component="section"
      id="contact"
      data-section
      sx={{ minHeight: "100svh", display: "flex", flexDirection: "column", color: "primary.contrastText", pt: { xs: 13, md: 17 }, pb: 2 }}
    >
      <Container data-float maxWidth="lg" sx={{ textAlign: "center", flex: { md: 1 } }}>
        <Typography variant="h2" sx={{ fontSize: "clamp(3rem, 7.6vw, 7rem)", mb: 3 }}>
          Looking for a developer?
        </Typography>
        <Link href={email.url} color="inherit" sx={{ fontSize: "clamp(1.35rem, 3vw, 2.5rem)", fontWeight: 600, overflowWrap: "anywhere" }}>
          {email.label}
        </Link>
        <Box sx={{ mt: 3.5, display: "flex", justifyContent: "center", gap: 1.5 }}>
          {others.map(({ label, url }) => (
            <Button key={label} href={url} target="_blank" rel="noopener" variant="contained" color="secondary">{label}</Button>
          ))}
        </Box>
      </Container>
      <SceneWindow />
      <Container component="footer" maxWidth="xl" sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 1 }}>
        <Typography sx={{ maxWidth: 520, fontSize: "1.05rem" }}>
          Inspired by Jantar Mantar, the stone observatory in Jaipur.
        </Typography>
        <Button href="#top" color="inherit">Back to daylight</Button>
      </Container>
    </Box>
  );
}
