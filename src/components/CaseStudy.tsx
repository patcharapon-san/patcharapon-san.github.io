"use client";
import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import { ds } from "@/design/tokens";

export type CaseStudyProps = {
  projectName: string;
  objective: string;
  description: string;
  technologies: readonly string[];
  challenges: readonly string[];
  solution: string;
  results: readonly string[];
  feedback?: string;
};

export default function CaseStudy({
  projectName,
  objective,
  description,
  technologies,
  challenges,
  solution,
  results,
  feedback,
}: CaseStudyProps) {
  return (
    <Paper sx={{ p: 3, border: `1px solid ${ds("border")}`, bgcolor: ds("surface") }}>
      <Typography variant="h5" sx={{ fontWeight: 700, color: ds("text"), mb: 2 }}>
        {projectName}
      </Typography>

      <Section title="Project Objective / Purpose" body={objective} />
      <Section title="Project Description" body={description} />

      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: ds("text"), mt: 2 }}>
        Technologies Used
      </Typography>
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, mb: 2 }}>
        {technologies.map((t) => (
          <Chip key={t} label={t} size="small" variant="outlined" sx={{ borderColor: ds("border"), color: ds("textMuted") }} />
        ))}
      </Stack>

      <ListSection title="Major Issues / Pain Points / Challenges" items={challenges} />
      <Section title="Solution Provided" body={solution} />
      <ListSection title="Results" items={results} />

      {feedback && <Section title="Feedback" body={feedback} />}
    </Paper>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: ds("text") }}>{title}</Typography>
      <Typography variant="body2" sx={{ color: ds("textMuted") }}>{body}</Typography>
    </Box>
  );
}

function ListSection({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: ds("text") }}>{title}</Typography>
      <Box component="ul" sx={{ m: 0, pl: 3 }}>
        {items.map((i, idx) => (
          <Typography key={idx} component="li" variant="body2" sx={{ color: ds("textMuted") }}>
            {i}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}
