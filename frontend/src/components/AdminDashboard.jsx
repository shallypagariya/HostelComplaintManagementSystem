import React from "react";
import { Box, Typography, Button, Paper, Grid } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3e5f5", p: 4 ,minWidth:"100vw"}}>
      <Paper
        elevation={4}
        sx={{
          p: 3,
          mb: 4,
          backgroundColor: "#7b1fa2",
          color: "#fff"
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Admin Dashboard
        </Typography>
        <Typography variant="subtitle1">Welcome, Admin!</Typography>
        <Button
          variant="contained"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            mt: 2,
            backgroundColor: "#ffffff",
            color: "#7b1fa2",
            "&:hover": {
              backgroundColor: "#e1bee7",
              color: "#6a1b9a"
            }
          }}
        >
          Logout
        </Button>
      </Paper>

      <Grid container spacing={3}>
        {/* Manage Complaints */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{ p: 3, textAlign: "center", cursor: "pointer" }}
            onClick={() => navigate("/all-complaints")}
          >
            <AssignmentIcon fontSize="large" color="primary" />
            <Typography variant="h6" mt={2}>
              Manage Complaints
            </Typography>
            <Typography variant="body2" mt={1}>
              View and assign student complaints to staff members.
            </Typography>
          </Paper>
        </Grid>

        {/* Manage Users */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{ p: 3, textAlign: "center", cursor: "pointer" }}
            onClick={() => navigate("/manage-users")}
          >
            <PeopleIcon fontSize="large" color="secondary" />
            <Typography variant="h6" mt={2}>
              Manage Users
            </Typography>
            <Typography variant="body2" mt={1}>
              Add, remove or edit student and staff accounts.
            </Typography>
          </Paper>
        </Grid>

        {/* View Reports */}
        {/* View Reports */}
<Grid item xs={12} md={4}>
  <Paper
    elevation={3}
    sx={{ p: 3, textAlign: "center", cursor: "pointer" }}
    onClick={() => navigate("/view-reports")}  // ✅ Navigate to ViewReports
  >
    <BarChartIcon fontSize="large" sx={{ color: "#ef6c00" }} />
    <Typography variant="h6" mt={2}>
      View Reports
    </Typography>
    <Typography variant="body2" mt={1}>
      Analyze complaint resolution data and stats.
    </Typography>
  </Paper>
</Grid>

      </Grid>
    </Box>
  );
}
