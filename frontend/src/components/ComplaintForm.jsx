import React, { useState } from "react";
import { Box, TextField, Button, Paper, Typography } from "@mui/material";

export default function ComplaintForm() {
  const [complaint, setComplaint] = useState({
    title: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Send complaint to backend
    console.log("Submitting Complaint:", complaint);
    setComplaint({ title: "", description: "" });
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" mb={2}>
        Submit a Complaint
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Title"
          fullWidth
          value={complaint.title}
          onChange={(e) => setComplaint({ ...complaint, title: e.target.value })}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Description"
          multiline
          rows={4}
          fullWidth
          value={complaint.description}
          onChange={(e) => setComplaint({ ...complaint, description: e.target.value })}
          sx={{ mb: 2 }}
        />
        <Button type="submit" variant="contained" color="primary">
          Submit
        </Button>
      </form>
    </Paper>
  );
}
