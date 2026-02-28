import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { AuthPage } from "./pages/AuthPage";
import { SubjectsPage } from "./pages/SubjectsPage";
import { SubjectDetailsPage } from "./pages/SubjectDetailsPage";
import { AITutorPage } from "./pages/AITutorPage";
import { MockTestsPage } from "./pages/MockTestsPage";
import { QuizPage } from "./pages/QuizPage";
import { JSCPage } from "./pages/JSCPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ProfileSetupPage } from "./pages/ProfileSetupPage";
import { VoiceTutorPage } from "./pages/VoiceTutorPage";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CursorGlow } from "./components/CursorGlow";
import { ParticleBackground } from "./components/ParticleBackground";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
        <div className="min-h-screen bg-black text-white selection:bg-accent/30 selection:text-white relative">
          <CursorGlow />
          <ParticleBackground />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <LandingPage />
                  <Footer />
                </>
              }
            />
            <Route path="/auth" element={<AuthPage />} />
            <Route
              path="/subjects"
              element={
                <>
                  <Navbar />
                  <SubjectsPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/subjects/:subjectId"
              element={
                <>
                  <Navbar />
                  <SubjectDetailsPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/ai-tutor"
              element={
                <>
                  <Navbar />
                  <AITutorPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/mock-tests"
              element={
                <>
                  <Navbar />
                  <MockTestsPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/quiz"
              element={
                <>
                  <Navbar />
                  <QuizPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/jsc"
              element={
                <>
                  <Navbar />
                  <JSCPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/dashboard"
              element={
                <>
                  <Navbar />
                  <DashboardPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/profile-setup"
              element={
                <>
                  <Navbar />
                  <ProfileSetupPage />
                  <Footer />
                </>
              }
            />
            <Route
              path="/voice-tutor"
              element={
                <>
                  <Navbar />
                  <VoiceTutorPage />
                  <Footer />
                </>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
