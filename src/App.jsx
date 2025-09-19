import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import FindQuestionPage from './pages/FindQuestionPage.jsx';
import NewPostPage from './pages/NewPostPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<FindQuestionPage />} />
          <Route
            path="/new"
            element={
              <RequireAuth>
                <NewPostPage />
              </RequireAuth>
            }
          />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
      <Footer /> {/* Added Footer */}
    </AuthProvider>
  );
}
