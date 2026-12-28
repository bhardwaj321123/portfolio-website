import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const links = [
  ["Projects", "#finance"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <Box
      component="nav"
      aria-label="Main"
      className="solid"
      sx={{
        position: "fixed",
        // A full-width bar on phones, so text can't show beside it while scrolling
        top: { xs: 0, md: 18 },
        left: { xs: 0, md: "50%" },
        right: { xs: 0, md: "auto" },
        transform: { md: "translateX(-50%)" },
        justifyContent: "center",
        zIndex: 5,
        display: "flex",
        p: 0.5,
        borderRadius: { xs: "0 0 18px 18px", md: 999 },
        bgcolor: "primary.main",
      }}
    >
      {links.map(([label, href]) => (
        <Button key={label} href={href} sx={{ color: "primary.contrastText", px: { xs: 1.5, sm: 2.5 }, fontSize: { xs: "0.9rem", sm: "1.1rem" }, "&:hover": { bgcolor: "secondary.main", color: "primary.main" } }}>
          {label}
        </Button>
      ))}
    </Box>
  );
}
