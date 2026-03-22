import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "leaflet/dist/leaflet.css"
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Services from "./pages/Services";
import RequestService from "./pages/RequestService";
import Admin from "./pages/Admin";
import ProtectedRoute from "./components/ProtectedRoute";
import Auth from "./pages/Auth";
import { Toaster } from "react-hot-toast";
import Tracking from "./components/TrackingMap";
import Footer from "./components/Footer"
import About from "./pages/About"

function App() {

  return (
    <Router>

      <Toaster position="top-right" />

      <Navbar />

      <Routes>

        {/* PUBLIC ROUTES */}

        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />

        {/* redirect /login to /auth */}
        <Route path="/login" element={<Navigate to="/auth" />} />
        <Route path = "/about" element={<About/>}/>
        {/* PROTECTED ROUTES */}

        <Route
          path="/services"
          element={
            <ProtectedRoute>
              <Services />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/request"
          element={
            <ProtectedRoute>
              <RequestService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      <Route 
      path = "/tracking"
      element = {<Tracking/>}
      />
      
      </Routes>
        <Footer/>
    </Router>
  );
}

export default App;