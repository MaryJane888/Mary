import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-red-700 text-white shadow-lg border-b-4 border-green-600">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

        <h1 className="text-3xl font-bold flex items-center gap-2">
          🎄 FELIZ NAVIDAD!!!
        </h1>

        <nav className="space-x-6 text-lg">
          <NavLink to="/" end className="hover:underline">
            Inicio ❄️
          </NavLink>

          <NavLink to="/componente1" className="hover:underline">
            Galería 🎁
          </NavLink>

          <NavLink to="/componente2" className="hover:underline">
            Cartilla 🎅
          </NavLink>

          <NavLink to="/componente2" className="hover:underline">
            Historia 🎅
          </NavLink>

          <NavLink to="/componente2" className="hover:underline">
            comidas 🎅
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
