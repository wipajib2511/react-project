import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Logo / Title */}
        <h1 className="text-xl font-semibold">
          NVC Training Center
        </h1>

        {/* Menu */}
        <ul className="flex space-x-6">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-yellow-300 ${
                  isActive ? "text-yellow-400 font-semibold" : ""
                }`
              }
            >
              หน้าแรก
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `hover:text-yellow-300 ${
                  isActive ? "text-yellow-400 font-semibold" : ""
                }`
              }
            >
              หลักสูตรที่เปิดสอน
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `hover:text-yellow-300 ${
                  isActive ? "text-yellow-400 font-semibold" : ""
                }`
              }
            >
              ติดต่อ
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;