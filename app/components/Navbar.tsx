import { FaLaptopCode } from "react-icons/fa";
import { NavLink } from "react-router";
const Navbar = () => {
    const base = "transition hover:text-indigo-400";
    const active = "text-indigo-400 font-semibold";
    const navActive = (link) => (link ? active : base);
    return (
        <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <NavLink
                    to="/"
                    className="
            flex items-center gap-2 text-lg font-bold text-blue-300">
                    <FaLaptopCode className="text-blue-400 text-xl" />
                    <span>The Friendly Developer</span>
                </NavLink>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6">
                    <div className="space-x-4 text-sm text-gray-300">
                        <NavLink
                            className={({ isActive }) =>
                                navActive(isActive)
                            }
                            to="/">
                            Home
                        </NavLink>
                        <NavLink
                            className={({ isActive }) =>
                                navActive(isActive)
                            }
                            to="projects">
                            Projects
                        </NavLink>
                        <NavLink
                            className={({ isActive }) =>
                                navActive(isActive)
                            }
                            to="blog">
                            Blog
                        </NavLink>
                        <NavLink
                            className={({ isActive }) =>
                                navActive(isActive)
                            }
                            to="about">
                            About
                        </NavLink>
                        <NavLink
                            className={({ isActive }) =>
                                navActive(isActive)
                            }
                            to="contact">
                            Contact
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
