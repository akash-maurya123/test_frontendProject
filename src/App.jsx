// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import ProjectDashboard from "./components/ProjectDashboard";
// import About from "./components/About";
// import Layout from "./components/Layout";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <Layout>
//               <ProjectDashboard />
//             </Layout>
//           }
//         />
//         <Route
//           path="/about"
//           element={
//             <Layout>
//               <About />
//             </Layout>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import ProjectDashboard from "./components/ProjectDashboard";
// import About from "./components/About";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<ProjectDashboard />} />
//         <Route path="/about" element={<About />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardContent from "./components/DashboardContent";
import About from "./components/About";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { Box } from "@mui/material";
import Experience from "./components/Experience";

const App = () => {
  return (
    <Router>
      <Box sx={{ display: "flex" }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <Box sx={{ flexGrow: 1 }}>
          <Navbar />
          <Box sx={{ p: 8 }}>
            <Routes>
              <Route path="/" element={<DashboardContent />} />
              <Route path="/about" element={<About />} />
              <Route path="/experience" element={<Experience/>} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </Router>
  );
};

export default App;
