
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

function Navbar() {
    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    return (
        <header className="sticky top-0 z-50 w-full h-16 bg-white border-b border-gray-200">

            <div className="h-full flex items-center justify-between px-3 sm:px-5 lg:px-8">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 shrink-0">

                    <span className="flex items-center justify-center w-9 h-7 sm:w-10 sm:h-8 bg-red-600 rounded-lg">
                        <svg
                            viewBox="0 0 24 24"
                            fill="white"
                            className="w-5 h-5"
                        >
                            <path d="M8 5.14v13.72L19 12 8 5.14Z" />
                        </svg>
                    </span>

                    <span className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
                        YouTube
                    </span>

                </Link>

                {/* Right Section */}
                <div className="flex items-center gap-3 sm:gap-5">

                    {/* Search Icon */}
                    <button
                        type="button"
                        className="sm:flex items-center justify-center p-2 rounded-full text-gray-700 hover:bg-gray-100 transition"
                        aria-label="Search"
                    >
                        <Search size={24} />
                    </button>

                    {/* Authentication */}
                    {isAuthenticated ? (

                        /* User Avatar */
                        <Link
                            to="/profile"
                            title="Your Profile"
                            className="shrink-0 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            {user?.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={user?.fullname || "User profile"}
                                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-gray-200 hover:opacity-80 transition"
                                />
                            ) : (
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase">
                                    {user?.fullname?.charAt(0) ||
                                        user?.username?.charAt(0) ||
                                        "U"}
                                </div>
                            )}
                        </Link>

                    ) : (

                        <div className="flex items-center gap-1 sm:gap-3">

                            <Link
                                to="/login"
                                className="px-3 py-2 text-sm sm:text-base text-gray-700 font-medium hover:bg-gray-100 rounded-full transition"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="px-3 sm:px-5 py-2 text-sm sm:text-base rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-medium hover:bg-blue-100 transition"
                            >
                                Register
                            </Link>

                        </div>
                    )}

                </div>
            </div>
        </header>
    );
}

export default Navbar;
