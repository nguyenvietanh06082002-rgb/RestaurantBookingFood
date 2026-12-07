import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router";
import { ROUTES } from "@/constants";
import { ROLES, ProtectedRoute, logout, getCurrentUser } from "@/features/auth";
import { MainLayout } from "@/components/layout";
import { BackToTop } from "@/components/common/Button";
import { HomePage } from "@/pages/home";
import { AboutPage } from "@/pages/about";
import { ReviewsPage } from "@/pages/reviews";
import { NewsPage } from "@/pages/news";
import { LoginPage } from "@/pages/auth";
import { RegisterPage } from "@/pages/register";
import { ProfilePage } from "@/pages/profile";
import { AdminPage } from "@/pages/admin";
import { ForbiddenPage, NotFoundPage } from "@/pages/errors";
import ProductsPage from "@/pages/products/ProductsPage";
import ProductDetailPage from "@/pages/products/ProductDetailPage";
import SpacesPage from "@/pages/spaces/SpacesPage";
import ReservationPage from "@/pages/reservation/ReservationPage";
import PaymentPage from "@/pages/payment/PaymentPage";

export default function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate(ROUTES.LOGIN);
  };

  return (
    <>
      <Routes>
        <Route element={<MainLayout user={user} onLogout={handleLogout} />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route
            path={ROUTES.PRODUCTS}
            element={<ProductsPage user={user} />}
          />
          <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetailPage />} />
          <Route path={ROUTES.SPACES} element={<SpacesPage user={user} />} />
          <Route
            path={ROUTES.RESERVATION}
            element={
              <ProtectedRoute user={user}>
                <ReservationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.PAYMENT}
            element={
              <ProtectedRoute user={user}>
                <PaymentPage />
              </ProtectedRoute>
            }
          />
          <Route path={ROUTES.REVIEWS} element={<ReviewsPage />} />
          <Route path={ROUTES.NEWS} element={<NewsPage />} />
          <Route
            path={ROUTES.LOGIN}
            element={<LoginPage onLogin={setUser} />}
          />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
          <Route
            path={ROUTES.PROFILE}
            element={
              <ProtectedRoute user={user}>
                <ProfilePage user={user} onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.ADMIN}
            element={
              <ProtectedRoute user={user} allowedRoles={[ROLES.ADMIN]}>
                <AdminPage onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />
          <Route path={ROUTES.FORBIDDEN} element={<ForbiddenPage />} />
        </Route>
        <Route path="/" element={<Navigate to={ROUTES.HOME} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {(location.pathname === ROUTES.HOME ||
        location.pathname === ROUTES.PRODUCTS) && <BackToTop />}
    </>
  );
}
