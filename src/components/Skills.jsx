import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { skills } from "../data.js";
import Section from "./Section.jsx";

export default function Skills({ activeSkill, onHoverSkill }) {
  return (
    <Section id="skills" night>
      <Typography variant="h2">Skills</Typography>
      <Typography sx={{ mt: 1.5, mb: 3, maxWidth: "26em" }}>Each one is a bead on the outer ring. Tap or point at a name to find it.</Typography>
      {skills.map(({ area, items }) => (
        <Box key={area} sx={{ mb: { xs: 2.5, md: 1.75 } }}>
          <Typography component="h3" sx={{ color: "secondary.main", fontWeight: 600 }}>{area}</Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 3.5 }}>
            {items.map((name) => (
              <ButtonBase
                key={name}
                onClick={() => onHoverSkill(name)}
                onMouseEnter={() => onHoverSkill(name)}
                onMouseLeave={() => onHoverSkill(null)}
                onFocus={() => onHoverSkill(name)}
                onBlur={() => onHoverSkill(null)}
                sx={{
                  minHeight: 44,
                  fontFamily: "Marcellus, serif",
                  fontSize: "clamp(1.7rem, 2.5vw, 2.4rem)",
                  color: activeSkill === name ? "secondary.main" : "inherit",
                  transition: "color 0.2s",
                }}
              >
                {name}
              </ButtonBase>
            ))}
          </Box>
        </Box>
      ))}
    </Section>
  );
}
