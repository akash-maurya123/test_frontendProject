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
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddIcon from "@mui/icons-material/Add";
import config from "../config";

const API_URL = config.apiUrl;

const DashboardContent = () => {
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
      const res = await axios.get(`${API_URL}/api/projects`);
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
        await axios.put(`${API_URL}/api/projects/${editId}`, payload);
      } else {
        await axios.post(`${API_URL}/api/projects`, payload);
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
      await axios.delete(`${API_URL}/api/projects/${id}`);
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
      {/* Top Cards */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <WorkIcon sx={{ fontSize: 40, color: "#1976d2", mr: 2 }} />
              <Box>
                <Typography variant="h6">Total Projects</Typography>
                <Typography variant="h5" fontWeight="bold">
                  {projects.length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <CodeIcon sx={{ fontSize: 40, color: "green", mr: 2 }} />
              <Box>
                <Typography variant="h6">Technologies</Typography>
                <Typography variant="h5" fontWeight="bold">
                  {[...new Set(projects.flatMap((p) => p.technology))].length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <StorageIcon sx={{ fontSize: 40, color: "orange", mr: 2 }} />
              <Box>
                <Typography variant="h6">Categories</Typography>
                <Typography variant="h5" fontWeight="bold">
                  {[...new Set(projects.map((p) => p.type || "Uncategorized"))].length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Projects Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 1 }}>
        <Table>
          <TableHead sx={{ bgcolor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "#fff" }}>Image</TableCell>
              <TableCell sx={{ color: "#fff" }}>Title</TableCell>
              <TableCell sx={{ color: "#fff", width: "200px" }}>Description</TableCell>

              <TableCell sx={{ color: "#fff" }}>Technology</TableCell>
              <TableCell sx={{ color: "#fff" }}>Type</TableCell>
              <TableCell sx={{ color: "#fff" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projects.map((p) => (
              <TableRow key={p._id}>
                <TableCell>
                  <Avatar src={p.image} variant="rounded" />
                </TableCell>
                <TableCell>{p.title}</TableCell>
                <TableCell>{p.description}</TableCell>
                <TableCell>{p.technology.join(", ")}</TableCell>
                <TableCell>{p.type || "N/A"}</TableCell>
                <TableCell>
                  <Tooltip title="Edit">
                    <IconButton color="primary" onClick={() => handleOpen(p)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton color="error" onClick={() => handleDelete(p._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="View">
                    <IconButton color="secondary">
                      <VisibilityIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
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

export default DashboardContent;
