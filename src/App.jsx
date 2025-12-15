import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import NGODashboard from './pages/NGODashboard';
import StudentPanel from './pages/StudentPanel';
import LandingPage from './pages/LandingPage';
import './index.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/ngo" element={<NGODashboard />} />
          <Route path="/student" element={<StudentPanel />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
