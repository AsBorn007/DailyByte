
import { NavLink } from "react-router-dom";
import SectionContainer from "../SectionWrapper/SectionContainer";

const Navbar = () => {
  const NavbarMenus = [
    { navurl: "/", menuName: "Top Stories" },
    { navurl: "/tech", menuName: "Tech" },
    { navurl: "/ai", menuName: "AI" },
    { navurl: "/startups", menuName: "Startups" },
    { navurl: "/gadgets", menuName: "Gadgets" },
    { navurl: "/india", menuName: "India" },
    { navurl: "/newsletter", menuName: "Newsletter" },
  ];

  return (
 
      <nav>
        <ul className="flex items-center gap-8  py-4 ">
          {NavbarMenus.map(({ navurl, menuName }) => (
            <li key={navurl}>
              <NavLink
                to={navurl}
                end={navurl === "/"}
                className={({ isActive }) =>
                  `relative text-sm font-semibold transition-colors duration-200
                  ${
                    isActive
                      ? "text-blue-600 after:absolute after:left-0 after:-bottom-4 after:h-0.5 after:w-full after:bg-blue-600"
                      : "text-gray-600 hover:text-blue-600"
                  }`
                }
              >
                {menuName}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

  );
};

export default Navbar;
