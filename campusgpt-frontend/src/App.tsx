import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Import Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import IkigaiAssessment from './pages/IkigaiAssessment';
import CareerRecommendations from './pages/CareerRecommendations';
import Chat from './pages/Chat';
import SkillGap from './pages/SkillGap';
import GrowthDashboard from './pages/GrowthDashboard';

// Import Route Guards
import ProtectedRoute from './components/ProtectedRoute';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ikigai" element={<IkigaiAssessment />} />
            <Route path="/recommendations" element={<CareerRecommendations />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/skills" element={<SkillGap />} />
            <Route path="/growth" element={<GrowthDashboard />} />
          </Route>

          {/* Catch-all redirects */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
};

export default App;
