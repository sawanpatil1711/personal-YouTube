
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useState } from "react";

function Navbar() {
    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        const query = searchQuery.trim();

        if (!query) return;

        navigate(`/search?q=${encodeURIComponent(query)}`);
    };

    return (
        <header className="fixed top-0 left-0 z-50 w-full h-14 sm:h-16 bg-white border-b border-gray-200">

            <div className="h-full flex items-center gap-2 sm:gap-4 px-3 sm:px-5 lg:px-8">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="flex items-center justify-center w-8 h-6 sm:w-10 sm:h-8 bg-red-600 rounded-md sm:rounded-lg">
                        <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4 sm:w-5 sm:h-5">
                            <path d="M8 5.14v13.72L19 12 8 5.14Z" />
                        </svg>
                    </span>

                    <span className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900">
                        YouTube
                    </span>
                </Link>

                {/* Search Bar */}
                <form
                    onSubmit={handleSearch}
                    className="flex-1 min-w-0 max-w-xl mx-auto"
                >
                    <div className="flex w-full h-9 sm:h-11 border border-gray-300 rounded-full overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition">

                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1 min-w-0 w-0 px-3 sm:px-4 text-xs sm:text-base outline-none bg-transparent"
                        />

                        <button
                            type="submit"
                            aria-label="Search"
                            className="flex items-center justify-center w-9 sm:w-16 shrink-0 bg-gray-50 border-l border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                        >
                            <Search size={18} className="sm:w-5 sm:h-5" />
                        </button>

                    </div>
                </form>

                {/* Authentication */}
                <div className="flex items-center shrink-0">

                    {isAuthenticated ? (
                        <Link
                            to="/profile"
                            title="Your Profile"
                            className="rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            {user?.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={user?.fullname || "User profile"}
                                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border border-gray-200 hover:opacity-80 transition"
                                />
                            ) : (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase text-sm">
                                    {user?.fullname?.charAt(0) ||
                                        user?.username?.charAt(0) || "U"}
                                </div>
                            )}
                        </Link>
                    ) : (
                        <div className="flex items-center gap-1 sm:gap-3">
                            <Link
                                to="/login"
                                className="px-2 sm:px-3 py-2 text-xs sm:text-base text-gray-700 font-medium hover:bg-gray-100 rounded-full transition"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="px-2.5 sm:px-5 py-2 text-xs sm:text-base rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-medium hover:bg-blue-100 transition"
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
