import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

// One screen of the page. The camera has one shot for each of these, in order.
// The text has no box around it: it sits in the scene, and world/PageLink.jsx
// moves it together with the camera.
export default function Section({ id, side = "left", night = false, children }) {
  const isLeft = side === "left";
  return (
    <Box
      component="section"
      id={id}
      data-section
      sx={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { md: "center" },
        pt: { xs: "56px", md: 13 }, // 56px: the menu bar on phones
        pb: { xs: 6, md: 8 },
        color: night ? "primary.contrastText" : "text.primary",
        // Phones: all the text on screen follows the 3D sky, see PageLink.jsx
        transition: { xs: "color 0.25s", md: "none" },
        ".day &": { color: { xs: "text.primary", md: night ? "primary.contrastText" : "text.primary" } },
        ".night &": { color: { xs: "primary.contrastText", md: night ? "primary.contrastText" : "text.primary" } },
      }}
    >
      <SceneWindow />
      <Container maxWidth={false} sx={{ px: { xs: 2.5, md: "4.5vw" }, display: "flex", justifyContent: { md: isLeft ? "flex-start" : "flex-end" } }}>
        <Box data-float sx={{ width: { xs: "100%", md: "44vw" }, transformOrigin: isLeft ? "left center" : "right center" }}>
          {children}
        </Box>
      </Container>
    </Box>
  );
}

// Phones only: an empty part of the page, kept free for the 3D machine. The
// camera fits the machine into it, and the machine is hidden everywhere else,
// so it can never end up behind text. See world/windows.js.
export function SceneWindow() {
  return <Box data-window sx={{ display: { md: "none" }, flexGrow: 1, minHeight: "max(46svh, 230px)" }} />;
}

// The thin brass rule under a title. On wide screens a line runs from it to the planet.
export function Rule() {
  return <Box data-rule sx={{ height: 2, my: { xs: 2, md: 2.5 }, bgcolor: "currentcolor", opacity: 0.75 }} />;
}
