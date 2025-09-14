
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import AuthForm from "./components/AuthForm.jsx";
import BoardList from "./components/BoardList.jsx";
import KanbanBoard from "./components/KanbanBoard.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<AuthForm mode="login" />} />
          <Route path="/signup" element={<AuthForm mode="signup" />} />

          {/* Protected routes */}
          <Route path="/boards" element={
              <PrivateRoute> <BoardList /> </PrivateRoute>
            } />
          <Route path="/boards/new" element={
              <PrivateRoute> <KanbanBoard /></PrivateRoute>
            }/>
          <Route path="/boards/:boardId" element={
              <PrivateRoute> <KanbanBoard /> </PrivateRoute>
            } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
