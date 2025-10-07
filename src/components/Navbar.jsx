// import React from "react";
// import { AppBar, Toolbar, Typography, Button } from "@mui/material";
// import LogoutIcon from "@mui/icons-material/Logout";

// const Navbar = () => {
//   return (
//     <AppBar
//       position="fixed"
//       sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: "#1976d2" }}
//     >
//       <Toolbar>
//         <Typography variant="h6" noWrap sx={{ flexGrow: 1, fontWeight: "bold" }}>
//           🚀 Project Dashboard
//         </Typography>
//         <Button color="inherit" startIcon={<LogoutIcon />}>
//           Logout
//         </Button>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;

import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

const Navbar = () => {
  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        background: "#1565c0",
        width: "82.2%",
        right: 0,
        top: 0,
        zIndex: (theme) => theme.zIndex.drawer + 1, // stays above sidebar
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          My Dashboard
        </Typography>

        <Button
          color="inherit"
          variant="outlined"
          sx={{
            borderColor: "#fff",
            color: "#fff",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.15)",
              borderColor: "#fff",
            },
          }}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

