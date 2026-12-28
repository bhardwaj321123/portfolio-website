import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Slider from "@mui/material/Slider";
import Typography from "@mui/material/Typography";
import { world } from "../world/state.js";
import { contacts } from "../data.js";
import Section from "./Section.jsx";

export default function Hero() {
  const profiles = contacts.slice(1); // everything but the email address
  const [speed, setSpeed] = useState(1);

  function changeSpeed(_, value) {
    setSpeed(value); // moves the slider
    world.timeSpeed = value; // moves the planets
  }

  return (
    <Section id="top">
      <Typography variant="h1" sx={{ ml: { md: "-0.04em" } }}>Aditya</Typography>
      <Typography variant="subtitle1" component="p" sx={{ mt: { xs: 2, md: 4 }, maxWidth: { md: "34vw" } }}>
        Full-stack developer and computer science student in Jaipur. My name means the sun, so my projects are the planets. Drag to turn the machine.
      </Typography>
      <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
        <Button variant="contained" size="large" href="#finance">Visit the projects</Button>
        {profiles.map(({ label, url }) => (
          <Button key={label} variant="outlined" size="large" href={url} target="_blank" rel="noopener" sx={{ borderWidth: 2 }}>{label}</Button>
        ))}
      </Box>
      <Box className="solid" sx={{ mt: 3, width: 230 }}>
        <Typography id="speed-label" sx={{ fontWeight: 600 }}>Speed up time</Typography>
        <Slider aria-labelledby="speed-label" min={1} max={16} step={0.5} value={speed} onChange={changeSpeed} sx={{ py: 1.5 }} />
      </Box>
    </Section>
  );
}
