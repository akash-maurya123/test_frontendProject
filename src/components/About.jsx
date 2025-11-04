import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  List,
  ListItem,
  ListItemText,
  Chip,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Tooltip,
  Divider,
  LinearProgress,
  Avatar,
  CardHeader,
  Alert,
  CircularProgress,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import LanguageIcon from "@mui/icons-material/Language";
import CodeIcon from "@mui/icons-material/Code";
import StarIcon from "@mui/icons-material/Star";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import WorkIcon from "@mui/icons-material/Work";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import config from "../config";


// const API_URL = "http://localhost:8000/api/profile";/
const API_URL = config.apiUrl;


const AboutContent = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    jobRole: "",
    experience: "",
    address: "",
    about: {
      description: "",
      profile: {
        image: "",
        title: "",
        domain: "",
        education: "",
        languages: "",
        otherSkills: "",
        interests: "",
        projectsCompleted: ""
      }
    },
    skills: ""
  });

  // Fetch profile data
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`${API_URL}/api/profile`);
      setProfile(res.data);
    } catch (error) {
      console.error("Error fetching profile:", error);
      setError("Failed to load profile data");
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Open dialog for add/edit
  const handleOpen = (isEdit = false) => {
    setEditMode(isEdit);
    if (isEdit && profile) {
      setForm({
        name: profile.name || "",
        jobRole: profile.jobRole || "",
        experience: profile.experience || "",
        address: profile.address || "",
        about: {
          description: profile.about?.description || "",
          profile: {
            image: profile.about?.profile?.image || "",
            title: profile.about?.profile?.title || "",
            domain: profile.about?.profile?.domain?.join(", ") || "",
            education: profile.about?.profile?.education || "",
            languages: profile.about?.profile?.languages?.join(", ") || "",
            otherSkills: profile.about?.profile?.otherSkills?.join(", ") || "",
            interests: profile.about?.profile?.interests?.join(", ") || "",
            projectsCompleted: profile.about?.profile?.projectsCompleted?.toString() || "0"
          }
        },
        skills: profile.skills?.map(skill => `${skill.name}:${skill.percentage}`).join(", ") || ""
      });
    } else {
      setForm({
        name: "",
        jobRole: "",
        experience: "",
        address: "",
        about: {
          description: "",
          profile: {
            image: "",
            title: "",
            domain: "",
            education: "",
            languages: "",
            otherSkills: "",
            interests: "",
            projectsCompleted: "0"
          }
        },
        skills: ""
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setError("");
  };

  // Handle form submission
  const handleSubmit = async () => {
    try {
      setError("");
      
      // Validate required fields
      if (!form.name || !form.jobRole || !form.about.description) {
        setError("Please fill in all required fields");
        return;
      }

      const skillsArray = form.skills.split(",")
        .filter(skill => skill.trim())
        .map(skill => {
          const [name, percentage] = skill.split(":").map(s => s.trim());
          return { 
            name: name || "Skill", 
            percentage: parseInt(percentage) || 0 
          };
        });

      const payload = {
        name: form.name,
        jobRole: form.jobRole,
        experience: form.experience,
        address: form.address,
        skills: skillsArray,
        about: {
          description: form.about.description,
          profile: {
            image: form.about.profile.image,
            title: form.about.profile.title,
            domain: form.about.profile.domain.split(",").map(d => d.trim()).filter(d => d),
            education: form.about.profile.education,
            languages: form.about.profile.languages.split(",").map(l => l.trim()).filter(l => l),
            otherSkills: form.about.profile.otherSkills.split(",").map(s => s.trim()).filter(s => s),
            interests: form.about.profile.interests.split(",").map(i => i.trim()).filter(i => i),
            projectsCompleted: parseInt(form.about.profile.projectsCompleted) || 0
          }
        }
      };

      if (editMode && profile?._id) {
        await axios.put(`${API_URL}/api/profile/${profile._id}`, payload);
      } else {
        await axios.post(`${API_URL}/api/profile`, payload);
      }
      
      await fetchProfile();
      handleClose();
    } catch (error) {
      console.error("Error saving profile:", error);
      setError("Failed to save profile. Please try again.");
    }
  };

  // Delete profile
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete your profile? This action cannot be undone.")) {
      try {
        await axios.delete(`${API_URL}/api/profile/${profile._id}`);
        setProfile(null);
        setError("");
      } catch (error) {
        console.error("Error deleting profile:", error);
        setError("Failed to delete profile");
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
      <Typography variant="h4" align="center" gutterBottom sx={{ mb: 4, fontWeight: "bold", color: "#1976d2" }}>
        About Me
      </Typography>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 2, maxWidth: 800, mx: "auto" }}>
          {error}
        </Alert>
      )}

      {/* Action Buttons */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2, gap: 1, maxWidth: 800, mx: "auto" }}>
        {profile ? (
          <>
            <Tooltip title="Edit Profile">
              <Button 
                variant="outlined" 
                startIcon={<EditIcon />}
                onClick={() => handleOpen(true)}
              >
                Edit
              </Button>
            </Tooltip>
            <Tooltip title="Delete Profile">
              <Button 
                variant="outlined" 
                color="error" 
                startIcon={<DeleteIcon />}
                onClick={handleDelete}
              >
                Delete
              </Button>
            </Tooltip>
          </>
        ) : (
          <Button 
            variant="contained" 
            startIcon={<AddIcon />}
            onClick={() => handleOpen(false)}
          >
            Add Profile
          </Button>
        )}
      </Box>

      {/* Profile Content */}
      {profile ? (
        <Card sx={{ borderRadius: 3, maxWidth: 800, mx: "auto", mb: 4, boxShadow: 3 }}>
          {/* Header with Avatar */}
          <CardHeader
            avatar={
              <Avatar 
                src={profile.about?.profile?.image} 
                sx={{ width: 80, height: 80 }}
              >
                {profile.name?.charAt(0)}
              </Avatar>
            }
            title={
              <Typography variant="h5" fontWeight="bold">
                {profile.name}
              </Typography>
            }
            subheader={
              <Box sx={{ mt: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                  <WorkIcon fontSize="small" color="primary" />
                  <Typography variant="body1" color="text.secondary">
                    {profile.jobRole} • {profile.experience}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <LocationOnIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {profile.address}
                  </Typography>
                </Box>
              </Box>
            }
          />

          <CardContent>
            {/* About Description */}
            <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, mb: 3 }}>
              {profile.about?.description}
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <List>
                  <ListItem>
                    <PersonIcon sx={{ mr: 2, color: "#1976d2" }} />
                    <ListItemText 
                      primary="Profile" 
                      secondary={profile.about?.profile?.title || profile.jobRole} 
                    />
                  </ListItem>
                  <ListItem>
                    <SchoolIcon sx={{ mr: 2, color: "#FFD600" }} />
                    <ListItemText 
                      primary="Education" 
                      secondary={profile.about?.profile?.education} 
                    />
                  </ListItem>
                  <ListItem>
                    <LanguageIcon sx={{ mr: 2, color: "green" }} />
                    <ListItemText
                      primary="Languages"
                      secondary={
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 0.5 }}>
                          {profile.about?.profile?.languages?.map((language, index) => (
                            <Chip key={index} label={language} size="small" variant="outlined" />
                          ))}
                        </Box>
                      }
                    />
                  </ListItem>
                  <ListItem>
                    <EmojiEventsIcon sx={{ mr: 2, color: "orange" }} />
                    <ListItemText
                      primary="Interests"
                      secondary={
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 0.5 }}>
                          {profile.about?.profile?.interests?.map((interest, index) => (
                            <Chip key={index} label={interest} size="small" color="secondary" />
                          ))}
                        </Box>
                      }
                    />
                  </ListItem>
                </List>
              </Grid>
              <Grid item xs={12} md={6}>
                <List>
                  <ListItem>
                    <CodeIcon sx={{ mr: 2, color: "#aa00ff" }} />
                    <ListItemText
                      primary="Skills"
                      secondary={
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 0.5 }}>
                          {profile.about?.profile?.otherSkills?.map((skill, index) => (
                            <Chip key={index} label={skill} size="small" variant="outlined" />
                          ))}
                        </Box>
                      }
                    />
                  </ListItem>
                  <ListItem>
                    <StarIcon sx={{ mr: 2, color: "#ff1744" }} />
                    <ListItemText
                      primary="Domains"
                      secondary={
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 0.5 }}>
                          {profile.about?.profile?.domain?.map((domain, index) => (
                            <Chip key={index} label={domain} size="small" color="primary" />
                          ))}
                        </Box>
                      }
                    />
                  </ListItem>
                  <ListItem>
                    <EmojiEventsIcon sx={{ mr: 2, color: "#00e676" }} />
                    <ListItemText
                      primary="Projects Completed"
                      secondary={`${profile.about?.profile?.projectsCompleted || 0}+`}
                    />
                  </ListItem>
                </List>
              </Grid>
            </Grid>

            {/* Technical Skills with Progress Bars */}
            {profile.skills && profile.skills.length > 0 && (
              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ display: "flex", alignItems: "center" }}>
                  <StarIcon sx={{ mr: 1, color: "#ff6d00" }} />
                  Technical Skills
                </Typography>
                <Grid container spacing={2}>
                  {profile.skills.map((skill, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <Typography variant="body2" sx={{ minWidth: 80 }}>
                          {skill.name}
                        </Typography>
                        <Box sx={{ flexGrow: 1, ml: 2 }}>
                          <LinearProgress 
                            variant="determinate" 
                            value={skill.percentage} 
                            sx={{ 
                              height: 8, 
                              borderRadius: 4,
                              backgroundColor: '#e0e0e0',
                              '& .MuiLinearProgress-bar': {
                                backgroundColor: '#1976d2'
                              }
                            }}
                          />
                        </Box>
                        <Typography variant="body2" sx={{ minWidth: 40, textAlign: 'right' }}>
                          {skill.percentage}%
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </CardContent>
        </Card>
      ) : (
        /* Empty State */
        <Card sx={{ borderRadius: 3, maxWidth: 800, mx: "auto", mb: 4, boxShadow: 3, textAlign: 'center', py: 8 }}>
          <CardContent>
            <PersonIcon sx={{ fontSize: 64, color: "#bdbdbd", mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No Profile Found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Click the button below to create your profile and showcase your skills and experience.
            </Typography>
            <Button 
              variant="contained" 
              startIcon={<AddIcon />}
              onClick={() => handleOpen(false)}
              size="large"
            >
              Create Profile
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>
          {editMode ? "Edit Profile" : "Create Profile"}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {/* Basic Information */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Basic Information</Typography>
              <Divider />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Full Name *"
                fullWidth
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Job Role *"
                fullWidth
                value={form.jobRole}
                onChange={(e) => setForm({ ...form, jobRole: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Experience"
                fullWidth
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                placeholder="e.g., 2 Years"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Address"
                fullWidth
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="e.g., Delhi, India"
              />
            </Grid>

            {/* About Description */}
            <Grid item xs={12}>
              <TextField
                margin="dense"
                label="About Description *"
                fullWidth
                multiline
                rows={3}
                value={form.about.description}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { ...form.about, description: e.target.value }
                })}
                required
                placeholder="Describe your professional background and skills..."
              />
            </Grid>

            {/* Profile Details */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Profile Details</Typography>
              <Divider />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Profile Title"
                fullWidth
                value={form.about.profile.title}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, title: e.target.value }
                  }
                })}
                placeholder="e.g., Software Developer"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Education"
                fullWidth
                value={form.about.profile.education}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, education: e.target.value }
                  }
                })}
                placeholder="e.g., Bachelor of Technology"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Profile Image URL"
                fullWidth
                value={form.about.profile.image}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, image: e.target.value }
                  }
                })}
                placeholder="https://example.com/your-photo.jpg"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Projects Completed"
                fullWidth
                type="number"
                value={form.about.profile.projectsCompleted}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, projectsCompleted: e.target.value }
                  }
                })}
              />
            </Grid>

            {/* Arrays */}
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Domains (comma separated)"
                fullWidth
                multiline
                rows={2}
                value={form.about.profile.domain}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, domain: e.target.value }
                  }
                })}
                placeholder="Problem-Solving, Technical Expertise, Project Management"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Languages (comma separated)"
                fullWidth
                value={form.about.profile.languages}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, languages: e.target.value }
                  }
                })}
                placeholder="English, Hindi"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Skills (comma separated)"
                fullWidth
                multiline
                rows={2}
                value={form.about.profile.otherSkills}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, otherSkills: e.target.value }
                  }
                })}
                placeholder="Java, Python, DBMS, MySQL, HTML, CSS, JavaScript"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                margin="dense"
                label="Interests (comma separated)"
                fullWidth
                value={form.about.profile.interests}
                onChange={(e) => setForm({ 
                  ...form, 
                  about: { 
                    ...form.about, 
                    profile: { ...form.about.profile, interests: e.target.value }
                  }
                })}
                placeholder="Traveling, Playing Cricket, Listening Music"
              />
            </Grid>

            {/* Skills with percentages */}
            <Grid item xs={12}>
              <TextField
                margin="dense"
                label="Technical Skills with Percentages"
                fullWidth
                multiline
                rows={3}
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                placeholder="Java:95, Python:60, SQL:90, DSA:70, DBMS:80, MERN:80"
                helperText="Format: Skill:Percentage, Skill:Percentage (comma separated)"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleSubmit} color="primary" variant="contained">
            {editMode ? "Update Profile" : "Create Profile"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AboutContent;

// import React from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Grid,
//   List,
//   ListItem,
//   ListItemText,
//   Chip,
// } from "@mui/material";
// import PersonIcon from "@mui/icons-material/Person";
// import SchoolIcon from "@mui/icons-material/School";
// import LanguageIcon from "@mui/icons-material/Language";
// import CodeIcon from "@mui/icons-material/Code";
// import StarIcon from "@mui/icons-material/Star";
// import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

// const aboutData = {
//   name: "Hello! I'm a passionate Full Stack Developer skilled in making strong and scalable web applications. I have experience in both front-end and back-end development, which helps me create smooth and user-friendly experiences from start to finish.",
//   profile: "Software Developer",
//   domain: [
//     "Problem-Solving",
//     "Technical Expertise",
//     "Project Management",
//     "Database Management",
//     "Formal Training",
//     "Continuous Learning",
//     "Professional Experience",
//   ],
//   education: "Bachelor of Technology",
//   languages: ["English", "Hindi"],
//   skills: [
//     "Java",
//     "Python",
//     "DBMS",
//     "MySQL",
//     "Windows",
//     "HTML",
//     "CSS",
//     "JavaScript",
//     "Bootstrap",
//     "MERN",
//   ],
//   interests: ["Traveling", "Playing Cricket", "Listening Music"],
//   projects: 8,
// };

// const AboutContent = () => (
//   <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
//     <Typography variant="h4" align="center" gutterBottom>
//       About Me
//     </Typography>
//     <Card sx={{ borderRadius: 3, maxWidth: 800, mx: "auto", mb: 4, boxShadow: 3 }}>
//       <CardContent>
//         <Typography variant="h6" gutterBottom>
//           {aboutData.name}
//         </Typography>
//         <Grid container spacing={2}>
//           <Grid item xs={12} md={6}>
//             <List>
//               <ListItem>
//                 <PersonIcon sx={{ mr: 2, color: "#1976d2" }} />
//                 <ListItemText primary="Profile" secondary={aboutData.profile} />
//               </ListItem>
//               <ListItem>
//                 <SchoolIcon sx={{ mr: 2, color: "#FFD600" }} />
//                 <ListItemText primary="Education" secondary={aboutData.education} />
//               </ListItem>
//               <ListItem>
//                 <LanguageIcon sx={{ mr: 2, color: "green" }} />
//                 <ListItemText
//                   primary="Languages"
//                   secondary={aboutData.languages.join(", ")}
//                 />
//               </ListItem>
//               <ListItem>
//                 <EmojiEventsIcon sx={{ mr: 2, color: "orange" }} />
//                 <ListItemText
//                   primary="Interests"
//                   secondary={aboutData.interests.join(", ")}
//                 />
//               </ListItem>
//             </List>
//           </Grid>
//           <Grid item xs={12} md={6}>
//             <List>
//               <ListItem>
//                 <CodeIcon sx={{ mr: 2, color: "#aa00ff" }} />
//                 <ListItemText
//                   primary="Skills"
//                   secondary={aboutData.skills.join(", ")}
//                 />
//               </ListItem>
//               <ListItem>
//                 <StarIcon sx={{ mr: 2, color: "#ff1744" }} />
//                 <ListItemText
//                   primary="Domains"
//                   secondary={aboutData.domain.join(", ")}
//                 />
//               </ListItem>
//               <ListItem>
//                 <EmojiEventsIcon sx={{ mr: 2, color: "#00e676" }} />
//                 <ListItemText
//                   primary="Projects Completed"
//                   secondary={`${aboutData.projects} +`}
//                 />
//               </ListItem>
//             </List>
//           </Grid>
//         </Grid>
//       </CardContent>
//     </Card>
//   </Box>
// );

// export default AboutContent;

