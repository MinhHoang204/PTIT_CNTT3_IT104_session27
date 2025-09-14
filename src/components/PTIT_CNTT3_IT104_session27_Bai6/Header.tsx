import { NavLink } from "react-router-dom";

const Header = () => {
  const linkClass =
    "px-4 py-2 text-black hover:text-red-500 transition";
  const activeClass = "bg-red-500 text-white";

  return (
    <nav className="flex space-x-4 mb-4">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${linkClass} ${isActive ? activeClass : ""}`
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/product"
        className={({ isActive }) =>
          `${linkClass} ${isActive ? activeClass : ""}`
        }
      >
        Product
      </NavLink>
      <NavLink
        to="/detail"
        className={({ isActive }) =>
          `${linkClass} ${isActive ? activeClass : ""}`
        }
      >
        Detail
      </NavLink>
    </nav>
  );
};

export default Header;