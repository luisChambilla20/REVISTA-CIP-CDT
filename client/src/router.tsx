import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { IndexLayout } from "./layouts/IndexLayout";
import { NotFoundPage } from "./components/404";
import AuthPage from "./pages/authPage";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="*" element={<NotFoundPage />} />

          {/* Rutas con layout (página principal) */}
          <Route path="/" element={<IndexLayout />}>
            <Route index element={<div>Home Page</div>} />
            <Route path="equipo" element={<div>Equipo</div>} />
            <Route path="publicaciones" element={<div>Publicaciones</div>} />
            <Route path="about" element={<div>Acerca de</div>} />
            <Route path="avisos" element={<div>Avisos</div>} />
            <Route path="contacto" element={<div>Contacto</div>} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
