import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Settings, Database, Wifi } from 'lucide-react';
import { HomePage } from './pages/HomePage';
import { DishDetailPage } from './pages/DishDetailPage';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingSpinner } from './components/LoadingSpinner';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user, loading } = useAuth();
  const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
  const ENABLE_ADMIN = import.meta.env.VITE_ENABLE_ADMIN_PORTAL === 'true';

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner message="Initializing application..." size="lg" />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-gray-50">
          {/* Navigation */}
          <nav className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <Link to="/" className="text-xl font-bold text-gray-900">
                  Pret Tracker
                </Link>
                
                <div className="flex items-center space-x-4">
                  {/* Status Indicator */}
                  <div className={`flex items-center px-2 py-1 rounded-full text-xs ${
                    USE_MOCK_DATA 
                      ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {USE_MOCK_DATA ? (
                      <>
                        <Database className="w-3 h-3 mr-1" />
                        Demo
                      </>
                    ) : (
                      <>
                        <Wifi className="w-3 h-3 mr-1" />
                        Live
                      </>
                    )}
                  </div>
                  
                  {/* Admin Link */}
                  {ENABLE_ADMIN && (
                    <Link
                      to="/admin"
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                    >
                      <Settings className="w-4 h-4 mr-1" />
                      Admin
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </nav>

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dish/:dishId" element={<DishDetailPage />} />
            {ENABLE_ADMIN && (
              <Route 
                path="/admin" 
                element={user ? <AdminDashboard /> : <AdminLogin />} 
              />
            )}
          </Routes>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;