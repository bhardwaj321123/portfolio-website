import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { experience } from "../data.js";
import Section from "./Section.jsx";

export default function Experience() {
  return (
    <Section id="experience" side="right" night>
      <Typography variant="h2" sx={{ mb: { xs: 3, md: 3.5 } }}>Experience</Typography>
      {experience.map((entry, i) => {
        const isLast = i === experience.length - 1;
        return (
          <Box
            key={entry.title}
            sx={{
              position: "relative",
              pl: { xs: 4, md: 5 },
              pb: isLast ? 0 : 3.5,
              // the line, and a small sun on it for each entry
              "&::before": { content: '""', position: "absolute", left: 8, top: 14, bottom: isLast ? "auto" : -14, width: 2, bgcolor: "secondary.main", opacity: 0.6 },
              "&::after": { content: '""', position: "absolute", left: 0, top: 10, width: 18, height: 18, borderRadius: "50%", bgcolor: "secondary.main", boxShadow: "0 0 18px 4px rgba(255, 190, 90, 0.55)" },
            }}
          >
            <Typography variant="h3">{entry.title}</Typography>
            <Typography sx={{ mt: 0.5, color: "secondary.main", fontWeight: 600 }}>{entry.where}</Typography>
            <Typography sx={{ color: "secondary.main" }}>{entry.when}</Typography>
            <Typography sx={{ mt: 0.75 }}>{entry.text}</Typography>
          </Box>
        );
      })}
    </Section>
  );
}
