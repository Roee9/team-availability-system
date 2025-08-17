import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Statuses } from './pages/Statuses';
import { ProtectedRoute } from './router/ProtectedRoute';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/statuses"
            element={
              <ProtectedRoute>
                <Statuses />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/statuses" replace />} />
          <Route path="*" element={<Navigate to="/statuses" replace />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App; 