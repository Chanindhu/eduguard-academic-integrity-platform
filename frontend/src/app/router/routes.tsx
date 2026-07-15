// frontend/src/app/router/routes.tsx
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, LayoutGroup } from "framer-motion";

import AppLayout from "@/shared/layout/AppLayout";
import ProtectedRoute from "@/app/router/ProtectedRoute";

import Welcome from "@/features/student/pages/Welcome";
import LoginPage from "@/features/auth/pages/LoginPage";
import ForgotPassword from "@/features/auth/pages/ForgotPassword";
import RoleSelectPage from "@/features/auth/pages/RoleSelectPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import MFAPage from "@/features/auth/pages/MFAPage";
import GoogleCompletePage from "@/features/auth/pages/GoogleCompletePage";
import PrivacyPage from "@/features/auth/pages/PrivacyPage";

import LecturerLayout from "@/features/lecturer/layout/LecturerLayout";
import LecturerDashboard from "@/features/lecturer/pages/LecturerDashboard";
import LecturerClassesPage from "@/features/lecturer/pages/LecturerClassesPage";
import LecturerAssignmentsPage from "@/features/lecturer/pages/LecturerAssignmentsPage";
import LecturerReportsPage from "@/features/lecturer/pages/LecturerReportsPage";
import LecturerMarkingPage from "@/features/lecturer/pages/LecturerMarkingPage";
import LecturerMessagesPage from "@/features/lecturer/pages/LecturerMessagesPage";
import LecturerStudentsPage from "@/features/lecturer/pages/LecturerStudentsPage";
import LecturerSettingsPage from "@/features/lecturer/pages/LecturerSettingsPage";
import LecturerHelpPage from "@/features/lecturer/pages/LecturerHelpPage";

// Student nested routing
import StudentLayout from "@/features/student/layout/StudentLayout";
import StudentDashboardPage from "@/features/student/pages/StudentDashboardPage";
import StudentClassesPage from "@/features/student/pages/StudentClassesPage";
import StudentAssignmentsPage from "@/features/student/pages/StudentAssignmentsPage";
import StudentReportsPage from "@/features/student/pages/StudentReportsPage";
import StudentMessagesPage from "@/features/student/pages/StudentMessagesPage";
import StudentHelpPage from "@/features/student/pages/StudentHelpPage";
import StudentSettingsPage from "@/features/student/pages/StudentSettingsPage";

// admin
import AdminDashboard from "@/features/admin/pages/AdminDashboard";
import AdminLayout from "@/features/admin/layout/AdminLayout";
import AdminUsers from "@/features/admin/pages/AdminUsers";
import AdminClasses from "@/features/admin/pages/AdminClasses";
import AdminReports from "@/features/admin/pages/AdminReports";
import AdminCommunications from "@/features/admin/pages/AdminCommunication";
import AdminHelp from "@/features/admin/pages/AdminHelp";
import AdminSettings from "@/features/admin/pages/AdminSettings";

export default function AppRoutes() {
  const location = useLocation();

  return (
    <LayoutGroup id="auth-role-flow">
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {/* Global Layout wraps EVERYTHING */}
          <Route path="/" element={<AppLayout />}>
            {/* Public */}
            <Route index element={<Welcome />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="login/mfa" element={<MFAPage />} />
            <Route path="register" element={<RoleSelectPage />} />
            <Route path="register/choose" element={<RoleSelectPage />} />
            <Route path="register/:role" element={<RegisterPage />} />
            <Route path="google/complete" element={<GoogleCompletePage />} />
            <Route path="privacy" element={<PrivacyPage />} />

            {/* Student */}
            <Route
              path="student"
              element={
                <ProtectedRoute allow={["student"]}>
                  <StudentLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<StudentDashboardPage />} />
              <Route path="classes" element={<StudentClassesPage />} />
              <Route path="assignments" element={<StudentAssignmentsPage />} />
              <Route path="reports" element={<StudentReportsPage />} />
              <Route path="messages" element={<StudentMessagesPage />} />
              <Route path="help" element={<StudentHelpPage />} />
              <Route path="settings" element={<StudentSettingsPage />} />
            </Route>

            {/* Lecturer */}
<Route
  path="lecturer"
  element={
    <ProtectedRoute allow={["lecturer"]}>
      <LecturerLayout />
    </ProtectedRoute>
  }
>
  <Route index element={<Navigate to="dashboard" replace />} />

  <Route path="dashboard" element={<LecturerDashboard />} />

  <Route path="classes" element={<LecturerClassesPage />} />

  {/* 
    Safety redirect:
    If old dashboard buttons or old links use /lecturer/class/:classId,
    redirect them to the real classes page instead of falling into login.
  */}
  <Route
    path="class/:classId"
    element={<Navigate to="/lecturer/classes" replace />}
  />

  <Route path="assignments" element={<LecturerAssignmentsPage />} />
  <Route path="reports" element={<LecturerReportsPage />} />
  <Route path="marking" element={<LecturerMarkingPage />} />
  <Route path="messages" element={<LecturerMessagesPage />} />
  <Route path="students" element={<LecturerStudentsPage />} />
  <Route path="settings" element={<LecturerSettingsPage />} />
  <Route path="help" element={<LecturerHelpPage />} />
</Route>

            {/* Admin */}
            <Route
              path="admin"
              element={
                <ProtectedRoute allow={["admin"]}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="classes" element={<AdminClasses />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="communications" element={<AdminCommunications />} />
              <Route path="help" element={<AdminHelp />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </LayoutGroup>
  );
}