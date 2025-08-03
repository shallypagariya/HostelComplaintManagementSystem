import React, { useEffect, useState } from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Typography,
  Paper,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { getMyComplaints } from "./ApiFunctions";
import { toast } from "react-toastify";

export default function ViewComplaintsByEmail({ showAll, onEdit, onDelete, refreshTrigger }) {
  const [complaints, setComplaints] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchComplaints = async () => {
      console.log("📡 Fetching complaints with token:", token);
      const res = await getMyComplaints(token);
      console.log("✅ API response:", res);

      if (res.success) {
        console.log("🧾 Complaints received:", res.data);
        setComplaints(res.data);
      } else {
        console.error("❌ Error fetching complaints:", res.message);
        toast.error(res.message || "Failed to fetch complaints");
      }
    };

    fetchComplaints();
  }, [ refreshTrigger]);

  // 🔧 FIX: Define this
  const filteredComplaints = showAll ? complaints : complaints.slice(0, 2);

  return (
    <Paper elevation={4} sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Typography variant="h6">
          <PersonIcon sx={{ mb: -0.5 }} /> My Complaints
        </Typography>
      </Box>
      <Divider sx={{ mb: 2 }} />
      <List>
        {filteredComplaints.map((comp) => (
          <ListItem
            key={comp.id}
            sx={{
              mb: 1,
              borderBottom: "1px solid #ccc",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <ListItemText
              primary={comp.title}
              secondary={`Status: ${comp.status} | Date: ${comp.date}`}
            />
            <Box>
              <IconButton onClick={() => onEdit(comp.id)}>
                <EditIcon />
              </IconButton>
              <IconButton onClick={() => onDelete(comp.id)}>
                <DeleteIcon color="error" />
              </IconButton>
            </Box>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
