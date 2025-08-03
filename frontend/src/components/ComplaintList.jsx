import React from "react";
import { Box, Paper, Typography, Chip } from "@mui/material";

const dummyComplaints = [
  {
    id: 1,
    title: "Leaking tap",
    description: "The tap in the bathroom is leaking continuously.",
    status: "Pending",
  },
  {
    id: 2,
    title: "Wi-Fi not working",
    description: "Internet is down since morning.",
    status: "Resolved",
  },
];

export default function ComplaintList() {
  return (
    <Box>
      <Typography variant="h6" mb={2}>
        Your Complaints
      </Typography>

      {dummyComplaints.map((item) => (
        <Paper key={item.id} sx={{ p: 2, mb: 2 }}>
          <Typography variant="subtitle1" fontWeight="bold">
            {item.title}
          </Typography>
          <Typography variant="body2" sx={{ my: 1 }}>
            {item.description}
          </Typography>
          <Chip
            label={item.status}
            color={item.status === "Resolved" ? "success" : "warning"}
            size="small"
          />
        </Paper>
      ))}
    </Box>
  );
}
