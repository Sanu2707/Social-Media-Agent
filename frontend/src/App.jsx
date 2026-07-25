import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Drafts from "./pages/Drafts";
import DraftEditor from "./pages/DraftEditor";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Calendar from "./pages/Calendar";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/drafts"
          element={
            <ProtectedRoute>
              <Drafts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/drafts/:id"
          element={
            <ProtectedRoute>
              <DraftEditor />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
    path="/calendar"
    element={
        <ProtectedRoute>
            <Calendar />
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


      </Routes>
    </BrowserRouter>
  );
}

export default App;