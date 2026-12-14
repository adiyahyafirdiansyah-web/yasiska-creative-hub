import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DesignSystemPreview } from "../pages/DesignSystemPreview";
import { MosaicPreviewPage } from "../pages/MosaicPreviewPage";
import { CreatorProfilePage } from "../pages/public/CreatorProfilePage";
import { ExplorePage } from "../pages/public/ExplorePage";
import { HomePage } from "../pages/public/HomePage";
import { LoginInfoPage } from "../pages/public/LoginInfoPage";
import { MadingDetailPage } from "../pages/public/MadingDetailPage";
import { MadingPage } from "../pages/public/MadingPage";
import { NotFoundPage } from "../pages/public/NotFoundPage";
import { WorkDetailPage } from "../pages/public/WorkDetailPage";
import { SetupPlaceholder } from "../pages/SetupPlaceholder";
import { AdminCreatorFormPage } from "../pages/admin/AdminCreatorFormPage";
import { AdminCreatorsPage } from "../pages/admin/AdminCreatorsPage";
import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage";
import { AdminWorkFormPage } from "../pages/admin/AdminWorkFormPage";
import { AdminWorksPage } from "../pages/admin/AdminWorksPage";
import { AdminLayout } from "../layouts/AdminLayout";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {import.meta.env.DEV && (
          <>
            <Route
              path="/design-system-preview"
              element={<DesignSystemPreview />}
            />
            <Route
              path="/mosaic-preview"
              element={<MosaicPreviewPage />}
            />
          </>
        )}
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/mading" element={<MadingPage />} />
        <Route path="/mading/:slug" element={<MadingDetailPage />} />
        <Route path="/works/:id" element={<WorkDetailPage />} />
        <Route path="/creators/:id" element={<CreatorProfilePage />} />
        <Route path="/login" element={<LoginInfoPage />} />
        <Route
          path="/about"
          element={<SetupPlaceholder area="Public" />}
        />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="works" element={<AdminWorksPage />} />
          <Route
            path="works/new"
            element={<AdminWorkFormPage />}
          />
          <Route
            path="works/:id/edit"
            element={<AdminWorkFormPage />}
          />
          <Route path="creators" element={<AdminCreatorsPage />} />
          <Route
            path="creators/new"
            element={<AdminCreatorFormPage />}
          />
          <Route
            path="creators/:id/edit"
            element={<AdminCreatorFormPage />}
          />
        </Route>
        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
