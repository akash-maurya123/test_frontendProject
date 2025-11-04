import React from "react";
import { List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkIcon from "@mui/icons-material/Work";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";

import CodeIcon from "@mui/icons-material/Code";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      style={{
        width: 240,
        backgroundColor: "#1976d2",
        color: "#fff",
        height: "100vh",
        paddingTop: 50,
      }}
    >
      <List>
        <ListItem button component={Link} to="/">
          <ListItemIcon sx={{ color: "#fff" }}>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText sx={{ color: "#fff" }} primary="Dashboard" />
        </ListItem>

        <ListItem button component={Link} to="/projects">
          <ListItemIcon sx={{ color: "#fff" }}>
            <WorkIcon />
          </ListItemIcon>
          <ListItemText sx={{ color: "#fff" }} primary="Projects" />
        </ListItem>

        <ListItem button component={Link} to="/about">
          <ListItemIcon sx={{ color: "#fff" }}>
            <CodeIcon />
          </ListItemIcon>
          <ListItemText sx={{ color: "#fff" }} primary="About" />
        </ListItem>

        <ListItem button component={Link} to="/experience">
          <ListItemIcon sx={{ color: "#fff" }}>
            <WorkOutlineIcon />
          </ListItemIcon>
          <ListItemText sx={{ color: "#fff" }} primary="Experience" />
        </ListItem>
      </List>
    </div>
  );
};

export default Sidebar;
