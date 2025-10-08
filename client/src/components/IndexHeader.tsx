import { NavLink } from "react-router-dom";
import NavigationMenuWithDropdown from "./navigation-menu-03";

export const IndexHeader = () => {
  const navLinkClass =
    "text-white px-3 py-2 rounded uppercase font-bold relative transition " +
    "before:content-[''] before:absolute before:inset-0 before:scale-y-0 before:bg-white/20 before:rounded before:transition-transform before:duration-300 hover:before:scale-y-100 hover:before:origin-bottom " +
    "overflow-hidden" +
    "bg-gray-300 p-4 rounded-lg shadow-md";

  return (
    <>
      <div
        className="min-h-[40vh] w-full bg-cover bg-center relative"
        style={{ backgroundImage: "url('/IndexFondo.png')" }}
      >
        <header className="w-full relative bg-transparent container mx-auto px-4">
          <div className="h-[250px] relative w-full">
            <div className="absolute top-5 right-5">
              <ul className="flex gap-4 list-none m-0 p-0">
                <li>
                  <NavLink
                    to="register"
                    className={navLinkClass}
                    style={{ zIndex: 1 }}
                  >
                    <span className="relative z-10">Registro</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="login"
                    className={navLinkClass}
                    style={{ zIndex: 1 }}
                  >
                    <span className="relative z-10">Login</span>
                  </NavLink>
                </li>
              </ul>
            </div>
            <div className="absolute top-5 left-5">
              <NavLink to="/">
                <img
                  src="/logoIndex.png"
                  alt="Logo"
                  className="w-[120px] h-auto"
                />
              </NavLink>
            </div>
          </div>
        </header>
      </div>
      {/* Navegación debajo del header */}
      <nav className="bg-red-800 bg-opacity-90 py-4 w-full">
        <ul className="flex gap-4 list-none m-0 px-4 w-full max-w-screen-2xl mx-auto">
          <li>
            <NavLink to="/" className={navLinkClass}>
              <span className="relative z-10">Inicio</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/equipo" className={navLinkClass}>
              <span className="relative z-10">Equipo</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/publicaciones" className={navLinkClass}>
              <span className="relative z-10">Publicaciones</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={navLinkClass}>
              <span className="relative z-10">Acerca de</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/avisos" className={navLinkClass}>
              <span className="relative z-10">Avisos</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contacto" className={navLinkClass}>
              <span className="relative z-10">Contacto</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <NavigationMenuWithDropdown /> {/* Navegación con dropdown */}
    </>
  );
};
