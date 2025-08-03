import axios from "axios";

const BASE_URL = "http://localhost:8080";

// ============ AUTH ============

export const registerUser = async (userData) => {
  try {
    const res = await axios.post(`${BASE_URL}/api/auth/register`, userData);
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || "Registration failed",
    };
  }
};

export const loginUser = async (credentials) => {
  try {
    const res = await axios.post(`${BASE_URL}/api/auth/login`, credentials);
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || "Login failed",
    };
  }
};

// ============ COMPLAINTS ============

export const getMyComplaints = async (token) => {
  try {
    const res = await axios.get(`${BASE_URL}/complaints`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || "Failed to fetch complaints",
    };
  }
};

export const createComplaint = async (complaintData, token) => {
  try {
    const res = await axios.post(`${BASE_URL}/complaints`, complaintData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || "Failed to create complaint",
    };
  }
};

export const updateComplaint = async (id, updatedData, token) => {
  try {
    const res = await axios.put(`${BASE_URL}/complaints/${id}`, updatedData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || "Update failed",
    };
  }
};

export const deleteComplaint = async (id, token) => {
  try {
    await axios.delete(`${BASE_URL}/complaints/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || "Delete failed",
    };
  }
};


// export const getAllComplaints = async (token, page = 0, size = 6) => {
//   try {
//     const res = await axios.get(
//       `${BASE_URL}/complaints/all?page=${page}&size=${size}`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );
//     return { success: true, data: res.data };
//   } catch (err) {
//     return { success: false, message: err.message };
//   }
// };
// export const getAllComplaints = async (token, page = 0, size = 6) => {
//   try {
//     const res = await fetch(
//       `${BASE_URL}/complaints/all?page=${page}&size=${size}`,
//       {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );
//     return await res.json();
//   } catch (error) {
//     console.error("Error fetching complaints:", error);
//     return { success: false, message: error.message };
//   }
// };
export const getAllComplaints = async (token, page = 0, size = 6) => {
  try {
    const res = await fetch(
      `${BASE_URL}/complaints/all?page=${page}&size=${size}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch complaints");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching complaints:", error);
    return { data: [], currentPage: 0, totalItems: 0, totalPages: 0 };
  }
};



export const getPaginatedUsers = async (page, size, token) => {
  try {
    const res = await axios.get(`${BASE_URL}/getAllUsers?page=${page}&size=${size}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { success: true, data: res.data };
  } catch (error) {
    console.error("Failed to fetch users:", error);
    return { success: false, message: error.message };
  }
};


export const markComplaintResolved = async (id, token) => {
  try {
    const res = await axios.put(
      `${BASE_URL}/complaints/${id}/resolve`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return { success: true, data: res.data };
  } catch (err) {
    console.error("Error resolving complaint:", err);
    return { success: false, message: err.message };
  }
};

export const deleteComplaintByAdmin = async (id, token) => {
  try {
    await axios.delete(`${BASE_URL}/complaints/admin/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true };
  } catch (err) {
    console.error("Error deleting complaint:", err);
    return { success: false, message: err.message };
  }
};
export const fetchAnalytics = async () => {
  try {
    const token = localStorage.getItem("token"); // Ensure token is stored after login
    const res = await axios.get(`${BASE_URL}/complaints/analytics`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return res.data;
  } catch (err) {
    console.error("Failed to fetch analytics:", err);
    return null;
  }
};

