import { NavLink } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4 text-center">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-xl text-gray-600 mt-4">Página no encontrada</p>
      <p className="text-gray-500 mt-2">
        Lo sentimos, la página que estás buscando no existe.
      </p>
      <NavLink
        to="/"
        className="mt-6 inline-block bg-[#861710] text-white px-6 py-2 rounded-lg hover:bg-[#66120c] transition"
      >
        Volver al inicio
      </NavLink>
    </div>
  );
}
