import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppProviders } from "./providers/AppProviders";
import { AppShell } from "./components/layout/AppShell";

// Import all pages
import HomePage from "./routes/index";
import ExplorePage from "./routes/explore";
import SubscribePage from "./routes/subscribe";
import LibraryPage from "./routes/library";
import NotificationsPage from "./routes/notifications";
import ProfilePage from "./routes/profile";
import DashboardPage from "./routes/dashboard";
import ComicDetailPage from "./routes/comic.$comicId";
import ReaderPage from "./routes/read.$comicId.$chapterId";

// Admin routes
import AdminLayout from "./routes/admin";
import AdminOverview from "./routes/admin.index";
import AdminUsers from "./routes/admin.users";
import AdminContent from "./routes/admin.content";
import AdminReports from "./routes/admin.reports";
import AdminAnalytics from "./routes/admin.analytics";

// Auth routes
import AuthLayout from "./routes/auth";
import ForgotPassword from "./routes/auth.forgot";
import LoginPage from "./routes/auth.login";
import RegisterPage from "./routes/auth.register";
import ResetPassword from "./routes/auth.reset";

// Creator routes
import CreatorLayout from "./routes/creator";
import CreatorOverview from "./routes/creator.index";
import CreatorAnalytics from "./routes/creator.analytics";
import CreatorChapters from "./routes/creator.chapters";
import CreatorComics from "./routes/creator.comics";
import CreatorComments from "./routes/creator.comments";
import CreatorSchedule from "./routes/creator.schedule";
import CreatorSettings from "./routes/creator.settings";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProviders>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              {/* Public routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/subscribe" element={<SubscribePage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/comic/:comicId" element={<ComicDetailPage />} />
              
              {/* Immersive routes (no PublicHeader/PublicFooter, managed inside AppShell by checking paths) */}
              <Route path="/read/:comicId/:chapterId" element={<ReaderPage />} />
              
              {/* Auth Layout & pages */}
              <Route path="/auth" element={<AuthLayout />}>
                <Route path="forgot" element={<ForgotPassword />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="reset" element={<ResetPassword />} />
              </Route>

              {/* Admin Layout & pages */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminOverview />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="analytics" element={<AdminAnalytics />} />
              </Route>

              {/* Creator Layout & pages */}
              <Route path="/creator" element={<CreatorLayout />}>
                <Route index element={<CreatorOverview />} />
                <Route path="analytics" element={<CreatorAnalytics />} />
                <Route path="chapters" element={<CreatorChapters />} />
                <Route path="comics" element={<CreatorComics />} />
                <Route path="comments" element={<CreatorComments />} />
                <Route path="schedule" element={<CreatorSchedule />} />
                <Route path="settings" element={<CreatorSettings />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProviders>
    </QueryClientProvider>
  );
}
