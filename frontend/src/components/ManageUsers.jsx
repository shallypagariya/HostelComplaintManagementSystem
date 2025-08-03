import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
  Button, // ✅ Add this
} from "@mui/material";
import { useNavigate } from "react-router-dom"; // ✅ Add this
import { getPaginatedUsers } from "./ApiFunctions";

const PAGE_SIZE = 5;

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const navigate = useNavigate(); // ✅ Hook to navigate

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");
    const response = await getPaginatedUsers(page - 1, PAGE_SIZE, token);
    if (response.success) {
      const filteredUsers = response.data.content.filter(
        (user) => user.role === "STUDENT"
      );
      setUsers(filteredUsers);
      setTotalPages(response.data.totalPages);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <Box sx={{ p: 6, minHeight: "100vh", bgcolor: "#E6E6FA", width: "100vw" }}>
      {/* ✅ Back Button */}
      <Button
        variant="outlined"
        onClick={() => navigate("/admin-dashboard")}
        sx={{ mb: 2 }}
      >
        ⬅ Back to Dashboard
      </Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Manage Users
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.length > 0 ? (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.email}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3}>No student users found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>
    </Box>
  );
}
