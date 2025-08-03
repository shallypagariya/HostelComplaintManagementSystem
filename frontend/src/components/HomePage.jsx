
import React, { useState } from "react";
import {
  Box, Button, Grid, Typography, Paper, Divider,
  Select, MenuItem, FormControl, InputLabel, TextField
} from "@mui/material";
import ComplaintIcon from "@mui/icons-material/ReportProblem";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import AssessmentIcon from "@mui/icons-material/Assessment";
import { useNavigate } from "react-router-dom";

import { loginUser, registerUser } from "./ApiFunctions";


export default function HomePage() {
  const [category, setCategory] = useState("student");
  const [formType, setFormType] = useState(null);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();


  // const handleSubmit = async () => {
  //   let result;
  //   if (formType === "register") {
  //     const payload = { username, email, password, role: category };
  //     result = await registerUser(payload);
  //   } else {
  //     const payload = { email, password };
  //     result = await loginUser(payload);
  //   }

  //   if (result.success) {
  //     setMessage(`✅ ${formType === "login" ? "Login" : "Registration"} successful!`);
  //     if (formType === "login") {
  //       localStorage.setItem("token", result.data.token);
  //       localStorage.setItem("email", result.data.email);
  //       localStorage.setItem("role", result.data.role);
  //     } else {
  //       setFormType("login"); // Switch to login after successful registration
  //     }
  //     setUsername("");
  //     setEmail("");
  //     setPassword("");
  //   } else {
  //     setMessage(`❌ ${result.message}`);
  //   }
  // };

  const handleSubmit = async () => {
  let result;
  if (formType === "register") {
    const payload = { username, email, password, role: category };
    result = await registerUser(payload);
  } else {
    const payload = { email, password };
    result = await loginUser(payload);
  }

  if (result.success) {
    setMessage(`✅ ${formType === "login" ? "Login" : "Registration"} successful!`);

    if (formType === "login") {
      const { token, email: userEmail, role } = result.data;
      localStorage.setItem("token", token);
      localStorage.setItem("email", userEmail);
      localStorage.setItem("role", role);

      // Redirect based on role
      if (role === "STUDENT") {
        navigate("/student-dashboard");
      } else if (role === "ADMIN") {
        navigate("/admin-dashboard");
      } else if (role === "STAFF") {
        navigate("/staff-dashboard"); // optional, if you plan for it
      }
    } else {
      setFormType("login");
    }

    setUsername("");
    setEmail("");
    setPassword("");
  } else {
    setMessage(`❌ ${result.message}`);
  }
};


  return (
    <Box sx={{
      minHeight: "100vh", bgcolor: "#E6E6FA", width: "100vw",
      display: "flex", flexDirection: "column", justifyContent: "space-between"
    }}>
      {/* Header */}
      <Box py={4} textAlign="center">
        <Typography variant="h4" fontWeight="bold" color="primary">
          Hostel Complaint Management System
        </Typography>
        <Typography variant="body1" color="textSecondary" mt={2} px={3}>
          A simple portal to manage and resolve student hostel complaints.
        </Typography>
      </Box>

      {/* Main */}
      <Grid container spacing={2} justifyContent="center" alignItems="flex-start" px={4} mb={4}>
        {/* Features */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={4} direction="column" alignItems="center">
            <Grid item textAlign="center"><ComplaintIcon fontSize="large" /><Typography mt={1}>Easy Complaint Submission</Typography></Grid>
            <Grid item textAlign="center"><TrackChangesIcon fontSize="large" /><Typography mt={1}>Track Status in Real-Time</Typography></Grid>
            <Grid item textAlign="center"><AutoFixHighIcon fontSize="large" /><Typography mt={1}>Auto Routing to Staff</Typography></Grid>
            <Grid item textAlign="center"><AssessmentIcon fontSize="large" /><Typography mt={1}>Admin Dashboard & Reports</Typography></Grid>
          </Grid>
        </Grid>

        {/* Login/Register */}
        <Grid item xs={12} md={4}>
          <Paper elevation={6} sx={{ p: 4, textAlign: "center", minHeight: 400, maxWidth: 600, mx: "auto" }}>
            {formType ? (
              <>
                <Typography variant="h6" gutterBottom>
                  {formType === "login" ? "Login" : "Register"} ({category})
                </Typography>

                {message && <Typography color="error" mb={2}>{message}</Typography>}

                {formType === "register" && (
                  <TextField
                    label="Username" fullWidth sx={{ my: 1 }}
                    value={username} onChange={(e) => setUsername(e.target.value)}
                  />
                )}
                <TextField
                  label="Email" fullWidth sx={{ my: 1 }}
                  value={email} onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                  label="Password" type="password" fullWidth sx={{ my: 1 }}
                  value={password} onChange={(e) => setPassword(e.target.value)}
                />

                <Button
                  variant="contained" fullWidth onClick={handleSubmit}
                  sx={{ backgroundColor: "#7b1fa2", "&:hover": { backgroundColor: "#6a1b9a" }, my: 2 }}
                >
                  Submit
                </Button>

                <Button variant="text" fullWidth onClick={() => setFormType(null)}>
                  ← Back
                </Button>
              </>
            ) : (
              <>
                <Typography variant="h6" gutterBottom>Select Category</Typography>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Category</InputLabel>
                  <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
                    <MenuItem value="student">Student</MenuItem>
                   
                  </Select>
                </FormControl>

                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2" mb={1}>Already have an account?</Typography>
                <Button
                  variant="contained" fullWidth
                  sx={{ backgroundColor: "#7b1fa2", "&:hover": { backgroundColor: "#6a1b9a" }, mb: 2 }}
                  onClick={() => setFormType("login")}
                >
                  Login
                </Button>

                <Typography variant="subtitle2" mb={1}>Or register a new account</Typography>
                <Button
                  variant="outlined" fullWidth
                  onClick={() => setFormType("register")}
                  sx={{
                    color: "#7b1fa2", borderColor: "#7b1fa2",
                    "&:hover": { backgroundColor: "#f3e5f5", borderColor: "#6a1b9a", color: "#6a1b9a" }
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Footer */}
      <Box sx={{ backgroundColor: "#7b1fa2", py: 2, textAlign: "center", color: "white" }}>
        <Typography variant="subtitle1" fontWeight="bold">Contact Us</Typography>
        <Typography variant="body2">Phone: +91-9876543210 | Email: hostel-support@university.edu</Typography>
      </Box>
    </Box>
  );
}
