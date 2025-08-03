// ViewReports.jsx
import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { fetchAnalytics } from "./ApiFunctions"; // Adjust path if needed

export default function ViewReports() {
  const [analytics, setAnalytics] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    mostFrequentCategory: "N/A"
  });

  const navigate = useNavigate();

  useEffect(() => {
    const loadAnalytics = async () => {
      const data = await fetchAnalytics();
      if (data) setAnalytics(data);
    };
    loadAnalytics();
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3e5f5", p: 4,minWidth:"100vw" }}>
      <Button
        variant="contained"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/admin-dashboard")}
        sx={{
          mb: 3,
          backgroundColor: "#7b1fa2",
          "&:hover": { backgroundColor: "#6a1b9a" }
        }}
      >
        Back
      </Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Complaint Analytics Report
      </Typography>

      <Box
        display="flex"
        justifyContent="space-between"
        gap={2}
        p={2}
        flexWrap="wrap"
      >
        <Paper sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="subtitle2">🟢 Total Complaints</Typography>
          <Typography variant="h6">{analytics.total}</Typography>
        </Paper>

        <Paper sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="subtitle2">🔴 Pending</Typography>
          <Typography variant="h6">{analytics.pending}</Typography>
        </Paper>

        <Paper sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="subtitle2">✅ Resolved</Typography>
          <Typography variant="h6">{analytics.resolved}</Typography>
        </Paper>

        <Paper sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="subtitle2">🔁 Most Frequent Category</Typography>
          <Typography variant="h6">{analytics.mostFrequentCategory}</Typography>
        </Paper>
      </Box>
    </Box>
  );
}
