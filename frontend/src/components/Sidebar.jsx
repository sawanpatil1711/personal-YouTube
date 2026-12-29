
import {
    Home,
    User,
    Upload,
    Film,
    History,
    Heart,
    ListVideo,
    Plus
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {

    const mainLinks = [
        { name: "Home", path: "/", icon: Home },
        { name: "Subscriptions", path: "/subscriptions", icon: Film },
        { name: "Upload Video", path: "/upload", icon: Upload },
    ];

    const libraryLinks = [
        { name: "Your Channel", path: "/profile", icon: User },
        { name: "Watch History", path: "/watch-history", icon: History },
        { name: "Liked Videos", path: "/liked-videos", icon: Heart },
        { name: "Playlists", path: "/playlists", icon: ListVideo },
    ];

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition ${
            isActive
                ? "bg-gray-100 text-gray-900 font-semibold"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        }`;

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="
                hidden md:flex
                flex-col
                w-56 lg:w-60
                shrink-0
                fixed top-16 left-0
                h-[calc(100vh-4rem)]
                overflow-y-auto
                border-r border-gray-200
                bg-white
                p-3
            ">

                <nav className="flex flex-col gap-1">
                    {mainLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                className={linkClass}
                            >
                                <Icon size={21} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <hr className="my-4 border-gray-200" />

                <p className="px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Library
                </p>

                <nav className="flex flex-col gap-1">
                    {libraryLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={linkClass}
                            >
                                <Icon size={21} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </aside>

            {/* Mobile Horizontal Navigation */}
            <aside className="
                md:hidden
                sticky top-16
                z-40
                w-full
                bg-white
                border-b border-gray-200
            ">
                <nav className="
                    flex items-center gap-3
                    overflow-x-auto
                    px-3 py-3
                    scrollbar-hide
                ">

                    {/* Upload */}
                    <NavLink
                        to="/upload"
                        aria-label="Upload Video"
                        className="shrink-0 p-2 text-gray-800 hover:bg-gray-100 rounded-full"
                    >
                        <Plus size={25} />
                    </NavLink>

                    {/* All links except Your Channel */}
                    {[...mainLinks, ...libraryLinks]
                        .filter((item) => item.path !== "/profile" && item.path !== "/upload")
                        .map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                className={({ isActive }) =>
                                    `shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition ${
                                        isActive
                                            ? "bg-gray-900 text-white"
                                            : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                                    }`
                                }
                            >
                                {item.name === "Subscriptions"
                                    ? "Subs"
                                    : item.name === "Watch History"
                                    ? "History"
                                    : item.name === "Liked Videos"
                                    ? "Liked"
                                    : item.name}
                            </NavLink>
                        ))}
                </nav>
            </aside>

        </>
    );
}
