import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Section, { Rule } from "./Section.jsx";

export default function Project({ planet, side, title, summary, features, stack, codeUrl, demoUrl }) {
  return (
    <Section id={planet} side={side}>
      <Typography variant="h2">
        {demoUrl ? <Link href={demoUrl} target="_blank" rel="noopener" color="inherit" underline="hover">{title}</Link> : title}
      </Typography>
      <Rule />
      <Typography variant="subtitle1" component="p">{summary}</Typography>
      <Box component="ul" sx={{ pl: "1.1em", my: 2, "& li": { mb: 0.75 }, "& li::marker": { color: "#8a4b12" } }}>
        {features.map((feature) => (
          <Typography component="li" key={feature}>{feature}</Typography>
        ))}
      </Box>
      <Typography sx={{ fontWeight: 700 }}>{stack.join(", ")}</Typography>
      <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
        {demoUrl && <Button variant="contained" href={demoUrl} target="_blank" rel="noopener">Open the demo</Button>}
        {codeUrl ? (
          <Button variant="outlined" href={codeUrl}>View the code</Button>
        ) : (
          <Typography sx={{ fontWeight: 600 }}>Code link coming soon</Typography>
        )}
      </Box>
    </Section>
  );
}
