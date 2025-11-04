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
  Tooltip,
  IconButton,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Chip,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import DateRangeIcon from "@mui/icons-material/DateRange";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import VisibilityIcon from "@mui/icons-material/Visibility";
import config from "../config";


// const API_URL = "http://localhost:8000/api/experiences";
const API_URL = config.apiUrl;

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [open, setOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [form, setForm] = useState({
    period: "",
    position: "",
    company: "",
    companyDescription: "",
    responsibilities: "",
    technologies: "",
  });
  const [editId, setEditId] = useState(null);

  // ✅ Fetch all experiences
  const fetchExperiences = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/experiences`);
      setExperiences(res.data);
    } catch (error) {
      console.error("Error fetching experiences:", error);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  // ✅ Open Add/Edit Dialog
  const handleOpen = (experience = null) => {
    if (experience) {
      setForm({
        period: experience.period,
        position: experience.position,
        company: experience.company,
        companyDescription: experience.companyDescription,
        responsibilities: experience.responsibilities.join(", "),
        technologies: experience.technologies.join(", "),
      });
      setEditId(experience._id);
    } else {
      setForm({
        period: "",
        position: "",
        company: "",
        companyDescription: "",
        responsibilities: "",
        technologies: "",
      });
      setEditId(null);
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  // ✅ Open View Dialog
  const handleViewOpen = (experience) => {
    setSelectedExperience(experience);
    setViewOpen(true);
  };

  const handleViewClose = () => {
    setViewOpen(false);
    setSelectedExperience(null);
  };

  // ✅ Add or Update Experience
  const handleSubmit = async () => {
    const payload = {
      ...form,
      responsibilities: form.responsibilities.split(",").map((r) => r.trim()),
      technologies: form.technologies.split(",").map((t) => t.trim()),
    };

    try {
      if (editId) {
        await axios.put(`${API_URL}/api/experiences/${editId}`, payload);
      } else {
        await axios.post(`${API_URL}/api/experiences`, payload);
      }
      fetchExperiences();
      handleClose();
    } catch (error) {
      console.error("Error saving experience:", error);
    }
  };

  // ✅ Delete Experience
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this experience?")) {
      try {
        await axios.delete(`${API_URL}/api/experiences/${id}`);
        fetchExperiences();
      } catch (error) {
        console.error("Error deleting experience:", error);
      }
    }
  };

  // ✅ Truncate text with ellipsis
  const truncateText = (text, maxLength) => {
    if (!text) return "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
      {/* Top Stats */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <WorkIcon sx={{ fontSize: 40, color: "#1976d2", mr: 2 }} />
              <Box>
                <Typography variant="h6">Total Experience</Typography>
                <Typography variant="h5" fontWeight="bold">
                  {experiences.length} Roles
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
                <Typography variant="h6" fontWeight="bold">
                  {experiences[0]?.position || "N/A"}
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

      {/* Experience Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 , width: "900px" }}>
        <Table>
          <TableHead sx={{ bgcolor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "#fff", width: "100px" }}>Period</TableCell>
              <TableCell sx={{ color: "#fff", width: "150px" }}>Position</TableCell>
              <TableCell sx={{ color: "#fff", width: "150px" }}>Company</TableCell>
              <TableCell sx={{ color: "#fff", width: "200px" }}>Company Description</TableCell>
              <TableCell sx={{ color: "#fff", width: "150px" }}>Technologies</TableCell>
              <TableCell sx={{ color: "#fff", width: "200px" }}>Responsibilities</TableCell>
              <TableCell sx={{ color: "#fff", width: "120px" }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {experiences.map((exp) => (
              <TableRow key={exp._id} hover>
                <TableCell>
                  <Typography variant="body2" fontWeight="bold">
                    {exp.period}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{exp.position}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="medium">
                    {exp.company}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Tooltip title={exp.companyDescription} arrow>
                    <Typography variant="body2">
                      {truncateText(exp.companyDescription, 60)}
                    </Typography>
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {exp.technologies.slice(0, 2).map((tech, index) => (
                      <Chip 
                        key={index} 
                        label={tech} 
                        size="small" 
                        color="primary" 
                        variant="outlined"
                      />
                    ))}
                    {exp.technologies.length > 2 && (
                      <Tooltip title={exp.technologies.join(", ")} arrow>
                        <Chip 
                          label={`+${exp.technologies.length - 2}`} 
                          size="small" 
                        />
                      </Tooltip>
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Tooltip title={exp.responsibilities.join(" • ")} arrow>
                    <Box>
                      {exp.responsibilities.slice(0, 2).map((r, i) => (
                        <Typography key={i} variant="body2" sx={{ mb: 0.5 }}>
                          • {truncateText(r, 50)}
                        </Typography>
                      ))}
                      {exp.responsibilities.length > 2 && (
                        <Typography variant="body2" color="primary" sx={{ fontStyle: "italic" }}>
                          +{exp.responsibilities.length - 2} more...
                        </Typography>
                      )}
                    </Box>
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Tooltip title="View Details">
                      <IconButton 
                        color="info" 
                        size="small"
                        onClick={() => handleViewOpen(exp)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton 
                        color="primary" 
                        size="small"
                        onClick={() => handleOpen(exp)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton 
                        color="error" 
                        size="small"
                        onClick={() => handleDelete(exp._id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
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
        <DialogTitle>{editId ? "Edit Experience" : "Add New Experience"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Period"
            fullWidth
            value={form.period}
            onChange={(e) => setForm({ ...form, period: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Position"
            fullWidth
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Company"
            fullWidth
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Company Description"
            fullWidth
            multiline
            rows={2}
            value={form.companyDescription}
            onChange={(e) => setForm({ ...form, companyDescription: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Responsibilities (comma separated)"
            fullWidth
            multiline
            rows={2}
            value={form.responsibilities}
            onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
            placeholder="Developed web applications, Managed databases, etc."
          />
          <TextField
            margin="dense"
            label="Technologies (comma separated)"
            fullWidth
            value={form.technologies}
            onChange={(e) => setForm({ ...form, technologies: e.target.value })}
            placeholder="React, Node.js, MongoDB, etc."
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

      {/* View Details Dialog */}
      <Dialog open={viewOpen} onClose={handleViewClose} fullWidth maxWidth="md">
        {selectedExperience && (
          <>
            <DialogTitle>
              {selectedExperience.position} at {selectedExperience.company}
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="h6" color="primary" gutterBottom>
                    Period: {selectedExperience.period}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                    Company Description:
                  </Typography>
                  <Typography variant="body1" paragraph>
                    {selectedExperience.companyDescription}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                    Responsibilities:
                  </Typography>
                  <Box component="ul" sx={{ pl: 2 }}>
                    {selectedExperience.responsibilities.map((resp, index) => (
                      <li key={index}>
                        <Typography variant="body1">{resp}</Typography>
                      </li>
                    ))}
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                    Technologies:
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {selectedExperience.technologies.map((tech, index) => (
                      <Chip 
                        key={index} 
                        label={tech} 
                        color="primary" 
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleViewClose} color="primary">
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Experience;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Tooltip,
//   IconButton,
//   Fab,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   TextField,
// } from "@mui/material";
// import WorkIcon from "@mui/icons-material/Work";
// import DateRangeIcon from "@mui/icons-material/DateRange";
// import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import AddIcon from "@mui/icons-material/Add";

// const API_URL = "http://localhost:8000/api/experiences";

// const Experience = () => {
//   const [experiences, setExperiences] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [form, setForm] = useState({
//     period: "",
//     position: "",
//     company: "",
//     companyDescription: "",
//     responsibilities: "",
//     technologies: "",
//   });
//   const [editId, setEditId] = useState(null);

//   // ✅ Fetch all experiences
//   const fetchExperiences = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       setExperiences(res.data);
//     } catch (error) {
//       console.error("Error fetching experiences:", error);
//     }
//   };

//   useEffect(() => {
//     fetchExperiences();
//   }, []);

//   // ✅ Open Add/Edit Dialog
//   const handleOpen = (experience = null) => {
//     if (experience) {
//       setForm({
//         period: experience.period,
//         position: experience.position,
//         company: experience.company,
//         companyDescription: experience.companyDescription,
//         responsibilities: experience.responsibilities.join(", "),
//         technologies: experience.technologies.join(", "),
//       });
//       setEditId(experience._id);
//     } else {
//       setForm({
//         period: "",
//         position: "",
//         company: "",
//         companyDescription: "",
//         responsibilities: "",
//         technologies: "",
//       });
//       setEditId(null);
//     }
//     setOpen(true);
//   };

//   const handleClose = () => setOpen(false);

//   // ✅ Add or Update Experience
//   const handleSubmit = async () => {
//     const payload = {
//       ...form,
//       responsibilities: form.responsibilities.split(",").map((r) => r.trim()),
//       technologies: form.technologies.split(",").map((t) => t.trim()),
//     };

//     try {
//       if (editId) {
//         await axios.put(`${API_URL}/${editId}`, payload);
//       } else {
//         await axios.post(API_URL, payload);
//       }
//       fetchExperiences();
//       handleClose();
//     } catch (error) {
//       console.error("Error saving experience:", error);
//     }
//   };

//   // ✅ Delete Experience
//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`${API_URL}/${id}`);
//       fetchExperiences();
//     } catch (error) {
//       console.error("Error deleting experience:", error);
//     }
//   };

//   return (
//     <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
//       {/* Top Stats */}
//       <Grid container spacing={2} mb={3}>
//         <Grid item xs={12} md={4}>
//           <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
//             <CardContent sx={{ display: "flex", alignItems: "center" }}>
//               <WorkIcon sx={{ fontSize: 40, color: "#1976d2", mr: 2 }} />
//               <Box>
//                 <Typography variant="h6">Total Experience</Typography>
//                 <Typography variant="h5" fontWeight="bold">
//                   {experiences.length} Roles
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
//             <CardContent sx={{ display: "flex", alignItems: "center" }}>
//               <BusinessCenterIcon sx={{ fontSize: 40, color: "green", mr: 2 }} />
//               <Box>
//                 <Typography variant="h6">Latest Role</Typography>
//                 <Typography variant="h5" fontWeight="bold">
//                   {experiences[0]?.position || "N/A"}
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
//             <CardContent sx={{ display: "flex", alignItems: "center" }}>
//               <DateRangeIcon sx={{ fontSize: 40, color: "orange", mr: 2 }} />
//               <Box>
//                 <Typography variant="h6">Experience Years</Typography>
//                 <Typography variant="h5" fontWeight="bold">
//                   2+ Years
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Experience Table */}
//       <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3, width: "900px" }}>
//         <Table>
//           <TableHead sx={{ bgcolor: "#1976d2" }}>
//             <TableRow>
//               <TableCell sx={{ color: "#fff" }}>Period</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Position</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Company</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Company Description</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Technologies</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Responsibilities</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Action</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {experiences.map((exp) => (
//               <TableRow key={exp._id}>
//                 <TableCell>{exp.period}</TableCell>
//                 <TableCell>{exp.position}</TableCell>
//                 <TableCell>{exp.company}</TableCell>
//                 <TableCell>{exp.companyDescription}</TableCell>
//                 <TableCell>{exp.technologies.join(", ")}</TableCell>
//                 <TableCell>
//                   {exp.responsibilities.map((r, i) => (
//                     <Typography key={i} variant="body2">
//                       • {r}
//                     </Typography>
//                   ))}
//                 </TableCell>
//                 <TableCell>
//                   <Tooltip title="Edit">
//                     <IconButton color="primary" onClick={() => handleOpen(exp)}>
//                       <EditIcon />
//                     </IconButton>
//                   </Tooltip>
//                   <Tooltip title="Delete">
//                     <IconButton color="error" onClick={() => handleDelete(exp._id)}>
//                       <DeleteIcon />
//                     </IconButton>
//                   </Tooltip>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Add Button */}
//       <Fab
//         color="primary"
//         sx={{ position: "fixed", bottom: 40, right: 40 }}
//         onClick={() => handleOpen()}
//       >
//         <AddIcon />
//       </Fab>

//       {/* Dialog for Add/Edit */}
//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle>{editId ? "Edit Experience" : "Add New Experience"}</DialogTitle>
//         <DialogContent>
//           <TextField
//             margin="dense"
//             label="Period"
//             fullWidth
//             value={form.period}
//             onChange={(e) => setForm({ ...form, period: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Position"
//             fullWidth
//             value={form.position}
//             onChange={(e) => setForm({ ...form, position: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Company"
//             fullWidth
//             value={form.company}
//             onChange={(e) => setForm({ ...form, company: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Company Description"
//             fullWidth
//             multiline
//             rows={2}
//             value={form.companyDescription}
//             onChange={(e) => setForm({ ...form, companyDescription: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Responsibilities (comma separated)"
//             fullWidth
//             value={form.responsibilities}
//             onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Technologies (comma separated)"
//             fullWidth
//             value={form.technologies}
//             onChange={(e) => setForm({ ...form, technologies: e.target.value })}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose} color="error">
//             Cancel
//           </Button>
//           <Button onClick={handleSubmit} color="primary" variant="contained">
//             {editId ? "Update" : "Add"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default Experience;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Avatar,
//   Tooltip,
//   IconButton,
//   Fab,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   TextField,
// } from "@mui/material";
// import WorkIcon from "@mui/icons-material/Work";
// import CodeIcon from "@mui/icons-material/Code";
// import StorageIcon from "@mui/icons-material/Storage";
// import DateRangeIcon from "@mui/icons-material/DateRange";

// import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";

// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import AddIcon from "@mui/icons-material/Add";
// import config from "../config";

// const API_URL = config.apiUrl;

// const Experience = () => {

//     const experiences = [
//     {
//       id: 1,
//       company: "SRDT",
//       role: "Software Engineer",
//       duration: "Jan 2024 – Present",
//       location: "Lucknow, India",
//       image: "https://cdn-icons-png.flaticon.com/512/3135/3135768.png",
//       description:
//         "Developed and optimized web applications using the MERN stack. Improved database performance and created predictive models for campaign analysis.",
//     },
//     {
//       id: 2,
//       company: "AVSG Info System Pvt Ltd",
//       role: "Web Developer",
//       duration: "Mar 2023 – Dec 2023",
//       location: "Lucknow, India",
//       image: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png",
//       description:
//         "Worked on multiple web development projects using React, Node.js, and MongoDB. Focused on improving UI/UX and responsive design.",
//     },
//     {
//       id: 3,
//       company: "Digipodium",
//       role: "Full Stack Intern",
//       duration: "Jun 2022 – Sep 2022",
//       location: "Lucknow, India",
//       image: "https://cdn-icons-png.flaticon.com/512/3135/3135810.png",
//       description:
//         "Completed a full-stack internship, gaining hands-on experience in building CRUD applications using the MERN stack.",
//     },
//   ];

//   const [projects, setProjects] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     image: "",
//     technology: "",
//     type: "",
//   });
//   const [editId, setEditId] = useState(null);

//   // Fetch Projects
//   const fetchProjects = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       setProjects(res.data);
//     } catch (error) {
//       console.error("Error fetching projects:", error);
//     }
//   };

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   // Open Dialog (for Add/Edit)
//   const handleOpen = (project = null) => {
//     if (project) {
//       setForm({
//         title: project.title,
//         description: project.description,
//         image: project.image,
//         technology: project.technology.join(", "),
//         type: project.type || "",
//       });
//       setEditId(project._id);
//     } else {
//       setForm({
//         title: "",
//         description: "",
//         image: "",
//         technology: "",
//         type: "",
//       });
//       setEditId(null);
//     }
//     setOpen(true);
//   };

//   // Close Dialog
//   const handleClose = () => {
//     setOpen(false);
//   };

//   // Submit Add/Edit
//   const handleSubmit = async () => {
//     const payload = {
//       ...form,
//       technology: form.technology.split(",").map((t) => t.trim()),
//     };

//     try {
//       if (editId) {
//         await axios.put(`${API_URL}/${editId}`, payload);
//       } else {
//         await axios.post(API_URL, payload);
//       }
//       fetchProjects();
//       setOpen(false);
//     } catch (error) {
//       console.error("Error saving project:", error);
//     }
//   };

//   // Delete Project
//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`${API_URL}/${id}`);
//       fetchProjects();
//     } catch (error) {
//       console.error("Error deleting project:", error);
//     }
//   };

//   return (
//     <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
      

//        <Grid container spacing={2} mb={3}>
//         <Grid item xs={12} md={4}>
//           <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
//             <CardContent sx={{ display: "flex", alignItems: "center" }}>
//               <WorkIcon sx={{ fontSize: 40, color: "#1976d2", mr: 2 }} />
//               <Box>
//                 <Typography variant="h6">Total Experience</Typography>
//                 <Typography variant="h5" fontWeight="bold">
//                   {experiences.length}
//                    Roles
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
//             <CardContent sx={{ display: "flex", alignItems: "center" }}>
//               <BusinessCenterIcon sx={{ fontSize: 40, color: "green", mr: 2 }} />
//               <Box>
//                 <Typography variant="h6">Latest Role</Typography>
//                 <Typography variant="h5" fontWeight="bold">
//                   {experiences[0].role}
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
//             <CardContent sx={{ display: "flex", alignItems: "center" }}>
//               <DateRangeIcon sx={{ fontSize: 40, color: "orange", mr: 2 }} />
//               <Box>
//                 <Typography variant="h6">Experience Years</Typography>
//                 <Typography variant="h5" fontWeight="bold">
//                   2+ Years
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Projects Table */}
//       <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
//         <Table>
//           <TableHead sx={{ bgcolor: "#1976d2" }}>
//            <TableRow>
//               <TableCell sx={{ color: "#fff" }}>Company Logo</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Company</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Role</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Duration</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Location</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Description</TableCell>
//               <TableCell sx={{ color: "#fff" }}>Action</TableCell>

//             </TableRow>
//           </TableHead>
          
//         </Table>
//       </TableContainer>

//       {/* Add Button */}
//       <Fab
//         color="primary"
//         sx={{ position: "fixed", bottom: 40, right: 40 }}
//         onClick={() => handleOpen()}
//       >
//         <AddIcon />
//       </Fab>

//       {/* Dialog for Add/Edit */}
//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle>{editId ? "Edit Project" : "Add New Project"}</DialogTitle>
//         <DialogContent>
//           <TextField
//             margin="dense"
//             label="Title"
//             fullWidth
//             value={form.title}
//             onChange={(e) => setForm({ ...form, title: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Description"
//             fullWidth
//             value={form.description}
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Image URL"
//             fullWidth
//             value={form.image}
//             onChange={(e) => setForm({ ...form, image: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Technologies (comma separated)"
//             fullWidth
//             value={form.technology}
//             onChange={(e) => setForm({ ...form, technology: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Category / Type"
//             fullWidth
//             value={form.type}
//             onChange={(e) => setForm({ ...form, type: e.target.value })}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose} color="error">
//             Cancel
//           </Button>
//           <Button onClick={handleSubmit} color="primary" variant="contained">
//             {editId ? "Update" : "Add"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default Experience;
