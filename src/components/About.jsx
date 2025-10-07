
import React from "react";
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
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import LanguageIcon from "@mui/icons-material/Language";
import CodeIcon from "@mui/icons-material/Code";
import StarIcon from "@mui/icons-material/Star";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const aboutData = {
  name: "Hello! I'm a passionate Full Stack Developer skilled in making strong and scalable web applications. I have experience in both front-end and back-end development, which helps me create smooth and user-friendly experiences from start to finish.",
  profile: "Software Developer",
  domain: [
    "Problem-Solving",
    "Technical Expertise",
    "Project Management",
    "Database Management",
    "Formal Training",
    "Continuous Learning",
    "Professional Experience",
  ],
  education: "Bachelor of Technology",
  languages: ["English", "Hindi"],
  skills: [
    "Java",
    "Python",
    "DBMS",
    "MySQL",
    "Windows",
    "HTML",
    "CSS",
    "JavaScript",
    "Bootstrap",
    "MERN",
  ],
  interests: ["Traveling", "Playing Cricket", "Listening Music"],
  projects: 8,
};

const AboutContent = () => (
  <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
    <Typography variant="h4" align="center" gutterBottom>
      About Me
    </Typography>
    <Card sx={{ borderRadius: 3, maxWidth: 800, mx: "auto", mb: 4, boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {aboutData.name}
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <List>
              <ListItem>
                <PersonIcon sx={{ mr: 2, color: "#1976d2" }} />
                <ListItemText primary="Profile" secondary={aboutData.profile} />
              </ListItem>
              <ListItem>
                <SchoolIcon sx={{ mr: 2, color: "#FFD600" }} />
                <ListItemText primary="Education" secondary={aboutData.education} />
              </ListItem>
              <ListItem>
                <LanguageIcon sx={{ mr: 2, color: "green" }} />
                <ListItemText
                  primary="Languages"
                  secondary={aboutData.languages.join(", ")}
                />
              </ListItem>
              <ListItem>
                <EmojiEventsIcon sx={{ mr: 2, color: "orange" }} />
                <ListItemText
                  primary="Interests"
                  secondary={aboutData.interests.join(", ")}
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
                  secondary={aboutData.skills.join(", ")}
                />
              </ListItem>
              <ListItem>
                <StarIcon sx={{ mr: 2, color: "#ff1744" }} />
                <ListItemText
                  primary="Domains"
                  secondary={aboutData.domain.join(", ")}
                />
              </ListItem>
              <ListItem>
                <EmojiEventsIcon sx={{ mr: 2, color: "#00e676" }} />
                <ListItemText
                  primary="Projects Completed"
                  secondary={`${aboutData.projects} +`}
                />
              </ListItem>
            </List>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  </Box>
);

export default AboutContent;


// import React, { useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   IconButton,
//   Paper,
//   Button,
// } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import AddIcon from "@mui/icons-material/Add";

// const About = () => {
//   const [rows, setRows] = useState([
//     { id: 1, title: "Profile", value: "Software Developer" },
//     {
//       id: 2,
//       title: "Domain",
//       value:
//         "Problem-Solving, Technical Expertise, Project Management, Database Management",
//     },
//     { id: 3, title: "Education", value: "B.Tech in Computer Science" },
//     { id: 4, title: "Languages", value: "English, Hindi" },
//     {
//       id: 5,
//       title: "Other Skills",
//       value: "Java, Python, DBMS, MySQL, HTML, CSS, JavaScript, MERN",
//     },
//     { id: 6, title: "Interests", value: "Cricket, Traveling, Music" },
//   ]);

//   const handleAdd = () => {
//     alert("Add new information");
//   };

//   const handleEdit = (id) => {
//     alert(`Edit row with ID: ${id}`);
//   };

//   const handleDelete = (id) => {
//     const updated = rows.filter((row) => row.id !== id);
//     setRows(updated);
//   };

//   const handleView = (id) => {
//     alert(`View details for ID: ${id}`);
//   };

//   return (
//     <Box sx={{ flexGrow: 1, bgcolor: "#f4f6f8", p: 3, minHeight: "100vh" }}>
//       <Card sx={{ borderRadius: 3, boxShadow: 3, p: 3 }}>
//         <CardContent>
//           <Typography
//             variant="h4"
//             gutterBottom
//             sx={{ fontWeight: "bold", color: "#1976d2" }}
//           >
//             About Me
//           </Typography>

//           <Button
//             variant="contained"
//             color="primary"
//             startIcon={<AddIcon />}
//             sx={{ mb: 2 }}
//             onClick={handleAdd}
//           >
//             Add New
//           </Button>

//           <TableContainer component={Paper}>
//             <Table>
//               <TableHead sx={{ bgcolor: "#1976d2" }}>
//                 <TableRow>
//                   <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
//                     ID
//                   </TableCell>
//                   <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
//                     Title
//                   </TableCell>
//                   <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
//                     Value
//                   </TableCell>
//                   <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
//                     Actions
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {rows.map((row) => (
//                   <TableRow key={row.id} hover>
//                     <TableCell>{row.id}</TableCell>
//                     <TableCell>{row.title}</TableCell>
//                     <TableCell>{row.value}</TableCell>
//                     <TableCell>
//                       <IconButton
//                         color="primary"
//                         onClick={() => handleView(row.id)}
//                       >
//                         <VisibilityIcon />
//                       </IconButton>
//                       <IconButton
//                         color="success"
//                         onClick={() => handleEdit(row.id)}
//                       >
//                         <EditIcon />
//                       </IconButton>
//                       <IconButton
//                         color="error"
//                         onClick={() => handleDelete(row.id)}
//                       >
//                         <DeleteIcon />
//                       </IconButton>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default About;
