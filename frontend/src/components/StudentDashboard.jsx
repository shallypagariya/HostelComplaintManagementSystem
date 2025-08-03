import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import ReportIcon from "@mui/icons-material/Report";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ViewComplaintsByEmail from "./ViewComplaintsByEmail";

import {
  createComplaint,
  updateComplaint,
  deleteComplaint,
} from "./ApiFunctions";

export default function StudentDashboard() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Electricity");
  const [editingId, setEditingId] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [refreshCounter, setRefreshCounter] = useState(0); // for triggering reload

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleSubmit = async () => {
    if (!title || !description) {
      toast.error("Please fill in all fields");
      return;
    }

    if (editingId) {
      const res = await updateComplaint(editingId, { title, description, category }, token);
      if (res.success) {
        toast.success("Complaint updated successfully");
        setEditingId(null);
      } else {
        toast.error(res.message);
      }
    } else {
      const res = await createComplaint({ title, description, category }, token);
      if (res.success) {
        toast.success("Complaint submitted successfully");
        setShowAll(true); // to show after adding
      } else {
        toast.error(res.message);
      }
    }

    setTitle("");
    setDescription("");
    setRefreshCounter(prev => prev + 1); // trigger refresh in child
  };

  const handleEdit = (id, complaint) => {
    setEditingId(id);
    setTitle(complaint.title);
    setDescription(complaint.description);
    setCategory(complaint.category);
  };

  const handleDelete = async (id) => {
    const res = await deleteComplaint(id, token);
    if (res.success) {
      toast.success("Complaint deleted");
      setRefreshCounter(prev => prev + 1);
    } else {
      toast.error(res.message);
    }
  };
//minHeight: "100vh",
   // bgcolor: "#f3e5f5",
   // px: { xs: 2, sm: 4 },
   // py: 3,
  return (
    <Box
  sx={{
    minHeight: "100vh", bgcolor: "#E6E6FA", width: "100vw",
  }}
>
  <ToastContainer position="top-right" autoClose={2000} />

  {/* Header with Logout aligned to right top */}
  <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
    <Grid item xs={12} sm={6}>
      <Typography variant="h5" fontWeight="bold" color="primary">
        Welcome, Student 👋
      </Typography>
      <Typography variant="body1" color="textSecondary">
        Dashboard Overview
      </Typography>
    </Grid>
    <Grid item xs={12} sm={6} textAlign="right" sx={{ mt: { xs: 2, sm: 0 } }}>
      <Button
        variant="contained"
        color="error"
        startIcon={<LogoutIcon />}
        onClick={handleLogout}
      >
        LOGOUT
      </Button>
    </Grid>
  </Grid>

  {/* Main Grid Section */}
  <Grid container spacing={3}>
    {/* Complaint Form */}
    <Grid item xs={12} md={6}>
      <Paper elevation={4} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          <ReportIcon sx={{ mb: -0.5 }} /> {editingId ? "Edit Complaint" : "File a Complaint"}
        </Typography>
        <TextField
          label="Title"
          fullWidth
          sx={{ my: 1 }}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          multiline
          rows={4}
          sx={{ my: 1 }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          select
          label="Category"
          fullWidth
          sx={{ my: 1 }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <MenuItem value="Electricity">Electricity</MenuItem>
          <MenuItem value="Plumbing">Plumbing</MenuItem>
          <MenuItem value="Cleanliness">Cleanliness</MenuItem>
          <MenuItem value="Wi-Fi">Wi-Fi</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2, backgroundColor: "#7b1fa2", "&:hover": { backgroundColor: "#6a1b9a" } }}
          onClick={handleSubmit}
        >
          {editingId ? "Update Complaint" : "Submit Complaint"}
        </Button>
      </Paper>
    </Grid>

    {/* My Complaints Section */}
    <Grid item xs={12} md={6}>
      <ViewComplaintsByEmail
        showAll={showAll}
        onEdit={handleEdit}
        onDelete={handleDelete}
        refreshTrigger={refreshCounter}
      />
      <Box textAlign="right" mt={1}>
        <Button
          onClick={() => setShowAll((prev) => !prev)}
          size="small"
          variant="outlined"
        >
          {showAll ? "Hide" : "View All"}
        </Button>
      </Box>
    </Grid>
  </Grid>
</Box>

  );
}
