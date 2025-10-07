import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Tooltip,
  IconButton,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import DateRangeIcon from "@mui/icons-material/DateRange";

import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddIcon from "@mui/icons-material/Add";
import config from "../config";

const API_URL = config.apiUrl;

const Experience = () => {

    const experiences = [
    {
      id: 1,
      company: "SRDT",
      role: "Software Engineer",
      duration: "Jan 2024 – Present",
      location: "Lucknow, India",
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135768.png",
      description:
        "Developed and optimized web applications using the MERN stack. Improved database performance and created predictive models for campaign analysis.",
    },
    {
      id: 2,
      company: "AVSG Info System Pvt Ltd",
      role: "Web Developer",
      duration: "Mar 2023 – Dec 2023",
      location: "Lucknow, India",
      image: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png",
      description:
        "Worked on multiple web development projects using React, Node.js, and MongoDB. Focused on improving UI/UX and responsive design.",
    },
    {
      id: 3,
      company: "Digipodium",
      role: "Full Stack Intern",
      duration: "Jun 2022 – Sep 2022",
      location: "Lucknow, India",
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135810.png",
      description:
        "Completed a full-stack internship, gaining hands-on experience in building CRUD applications using the MERN stack.",
    },
  ];

  const [projects, setProjects] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    technology: "",
    type: "",
  });
  const [editId, setEditId] = useState(null);

  // Fetch Projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get(API_URL);
      setProjects(res.data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Open Dialog (for Add/Edit)
  const handleOpen = (project = null) => {
    if (project) {
      setForm({
        title: project.title,
        description: project.description,
        image: project.image,
        technology: project.technology.join(", "),
        type: project.type || "",
      });
      setEditId(project._id);
    } else {
      setForm({
        title: "",
        description: "",
        image: "",
        technology: "",
        type: "",
      });
      setEditId(null);
    }
    setOpen(true);
  };

  // Close Dialog
  const handleClose = () => {
    setOpen(false);
  };

  // Submit Add/Edit
  const handleSubmit = async () => {
    const payload = {
      ...form,
      technology: form.technology.split(",").map((t) => t.trim()),
    };

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, payload);
      } else {
        await axios.post(API_URL, payload);
      }
      fetchProjects();
      setOpen(false);
    } catch (error) {
      console.error("Error saving project:", error);
    }
  };

  // Delete Project
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
      

       <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <WorkIcon sx={{ fontSize: 40, color: "#1976d2", mr: 2 }} />
              <Box>
                <Typography variant="h6">Total Experience</Typography>
                <Typography variant="h5" fontWeight="bold">
                  {experiences.length}
                   Roles
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <BusinessCenterIcon sx={{ fontSize: 40, color: "green", mr: 2 }} />
              <Box>
                <Typography variant="h6">Latest Role</Typography>
                <Typography variant="h5" fontWeight="bold">
                  {experiences[0].role}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <DateRangeIcon sx={{ fontSize: 40, color: "orange", mr: 2 }} />
              <Box>
                <Typography variant="h6">Experience Years</Typography>
                <Typography variant="h5" fontWeight="bold">
                  2+ Years
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Projects Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: "#1976d2" }}>
           <TableRow>
              <TableCell sx={{ color: "#fff" }}>Company Logo</TableCell>
              <TableCell sx={{ color: "#fff" }}>Company</TableCell>
              <TableCell sx={{ color: "#fff" }}>Role</TableCell>
              <TableCell sx={{ color: "#fff" }}>Duration</TableCell>
              <TableCell sx={{ color: "#fff" }}>Location</TableCell>
              <TableCell sx={{ color: "#fff" }}>Description</TableCell>
              <TableCell sx={{ color: "#fff" }}>Action</TableCell>

            </TableRow>
          </TableHead>
          
        </Table>
      </TableContainer>

      {/* Add Button */}
      <Fab
        color="primary"
        sx={{ position: "fixed", bottom: 40, right: 40 }}
        onClick={() => handleOpen()}
      >
        <AddIcon />
      </Fab>

      {/* Dialog for Add/Edit */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{editId ? "Edit Project" : "Add New Project"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Title"
            fullWidth
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Image URL"
            fullWidth
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Technologies (comma separated)"
            fullWidth
            value={form.technology}
            onChange={(e) => setForm({ ...form, technology: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Category / Type"
            fullWidth
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="error">
            Cancel
          </Button>
          <Button onClick={handleSubmit} color="primary" variant="contained">
            {editId ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Experience;
