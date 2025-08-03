
import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, CircularProgress, TablePagination, AppBar, Toolbar, TextField, Button, Stack, MenuItem } from "@mui/material";


import {
  getAllComplaints,
  markComplaintResolved,
  deleteComplaintByAdmin,
} from "./ApiFunctions";

import { useNavigate } from "react-router-dom";

const AllComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredDate, setFilteredDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchText, setSearchText] = useState("");

  const [page, setPage] = useState(0); // 0-based
  const [rowsPerPage] = useState(6);
  const [totalCount, setTotalCount] = useState(0);

  const navigate = useNavigate();

  const fetchComplaints = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    const res = await getAllComplaints(token, page, rowsPerPage);
    if (res && res.data) {
      setComplaints(res.data);
      setTotalCount(res.totalItems || 0);
    } else {
      setComplaints([]);
      setTotalCount(0);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchComplaints();
  }, [page]);

  const handleResolve = async (id) => {
    const token = localStorage.getItem("token");
    const res = await markComplaintResolved(id, token);
    if (res.success) {
      setComplaints((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: "Resolved" } : c))
      );
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    const res = await deleteComplaintByAdmin(id, token);
    if (res.success) {
      setComplaints((prev) => prev.filter((c) => c.id !== id));
      setTotalCount((prev) => prev - 1);
    }
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const filteredComplaints = complaints.filter((c) => {
    const matchDate = filteredDate ? c.date.startsWith(filteredDate) : true;
    const matchStatus = statusFilter ? c.status === statusFilter : true;
    const matchCategory = categoryFilter ? c.category === categoryFilter : true;
    const matchSearch =
      searchText.trim() === ""
        ? true
        : c.user?.name?.toLowerCase().includes(searchText.toLowerCase()) ||
          c.user?.email?.toLowerCase().includes(searchText.toLowerCase());

    return matchDate && matchStatus && matchCategory && matchSearch;
  });

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#E6E6FA", width: "100vw" }}>
      <AppBar position="static" sx={{ bgcolor: "#5e35b1" }}>
        <Toolbar sx={{ flexWrap: "wrap", gap: 2 }}>
          <Button
            variant="contained"
            sx={{ bgcolor: "#2196f3", textTransform: "none" }}
            onClick={() => navigate("/admin-dashboard")}
          >
            ⬅ Back
          </Button>

          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Admin - Complaints Overview
          </Typography>

          <TextField
            type="date"
            label="Date"
            InputLabelProps={{ shrink: true }}
            value={filteredDate}
            onChange={(e) => setFilteredDate(e.target.value)}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />

          <TextField
            select
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{
              bgcolor: "white",
              borderRadius: 1,
              minHeight: "40px",
              minWidth: "100px",
            }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Resolved">Resolved</MenuItem>
          </TextField>

          <TextField
            select
            label="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            sx={{
              bgcolor: "white",
              borderRadius: 1,
              minHeight: "40px",
              minWidth: "100px",
            }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Wi-Fi">Wi-Fi</MenuItem>
            <MenuItem value="Electricity">Electricity</MenuItem>
            <MenuItem value="Water">Water</MenuItem>
            <MenuItem value="Food">Food</MenuItem>
          </TextField>

          <TextField
            label="Search Name/Email"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            sx={{
              bgcolor: "white",
              borderRadius: 1,
              minHeight: "40px",
              minWidth: "100px",
            }}
          />
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          All Student Complaints
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          <Paper elevation={3} sx={{ bgcolor: "#e3f2fd" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Title</strong></TableCell>
                  <TableCell><strong>Description</strong></TableCell>
                  <TableCell><strong>Category</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell><strong>Date</strong></TableCell>
                  <TableCell><strong>User</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredComplaints.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>{c.id}</TableCell>
                    <TableCell>{c.title}</TableCell>
                    <TableCell>{c.description}</TableCell>
                    <TableCell>{c.category}</TableCell>
                    <TableCell
                      sx={{
                        color: "white",
                        bgcolor:
                          c.status.toLowerCase() === "pending"
                            ? "red"
                            : "green",
                        borderRadius: 1,
                        textAlign: "center",
                      }}
                    >
                      {c.status}
                    </TableCell>
                    <TableCell>{c.date}</TableCell>
                    <TableCell>
                      {c.user?.name}
                      <br />
                      <small>{c.user?.email}</small>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        {c.status === "Pending" ? (
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            onClick={() => handleResolve(c.id)}
                          >
                            Resolve
                          </Button>
                        ) : (
                          <Button size="small" variant="outlined" disabled>
                            Resolved
                          </Button>
                        )}
                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          onClick={() => handleDelete(c.id)}
                        >
                          Delete
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <TablePagination
              component="div"
              count={totalCount}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              rowsPerPageOptions={[6]}
              onRowsPerPageChange={() => {}}
            />
          </Paper>
        )}
      </Box>
    </Box>
  );
};

export default AllComplaints;
