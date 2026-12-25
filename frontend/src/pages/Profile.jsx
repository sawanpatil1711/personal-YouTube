
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { getChannelVideos } from "../features/video/videoService.js";
import VideoCard from "../components/VideoCard.jsx";

import { logoutUser } from "../features/auth/authService.js";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice.js";

import { deleteVideo } from "../features/video/videoService.js";

function Profile() {
    const { user } = useSelector((state) => state.auth);

    const [channelVideos, setChannelVideos] = useState([]);

    const navigate = useNavigate()
    const dispatch = useDispatch()

    // console.log("channel video", channelVideos)

    useEffect(() => {
        const fetchChannelVideos = async () => {
            if (!user?._id) return;

            try {
                const response = await getChannelVideos(user._id);
                setChannelVideos(response.data.videos);
            } catch (error) {
                console.log("Error while fetching videos:", error);
            }
        };

        fetchChannelVideos();
    }, [user?._id]);

    const handlelogout = async () => {
        try {
            await logoutUser()
            dispatch(logout())
        } catch (error) {
            console.log("logout error", error)   
        }
    }

    const handleDelete = async(videoId) => {
        try {
            await deleteVideo(videoId)
            setChannelVideos((prevVideo) => prevVideo.filter((video) => video._id !== videoId))
        } catch (error) {
            console.log("error while deleting video", error)
            console.log(
                error.response?.data?.message || error
            );
        }
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-sm text-gray-500">Loading profile...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl w-full mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-6">

            {/* Cover Image */}
            <div className="w-full">
                <img
                    src={user.coverImage}
                    alt="Cover"
                    className="w-full h-28 sm:h-40 md:h-52 lg:h-64 object-cover rounded-xl sm:rounded-2xl"
                />
            </div>

            {/* Profile Header */}
            <div className="mt-5 sm:mt-7 flex items-center gap-3 sm:gap-5 md:gap-6">

                {/* Profile Avatar */}
                <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full object-cover border border-gray-200 shadow-sm shrink-0"
                />

                {/* User Details + Edit Button */}

            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">

                {/* User Details */}
                <div className="min-w-0 flex-1">
                    <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 truncate">
                        {user.username}
                    </h1>

                    <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1 truncate">
                        {user.fullname}
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 shrink-0">

                    {/* Edit Profile */}
                    <Link
                        to="/edit-profile"
                        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full border border-gray-200 text-gray-700 font-medium text-xs sm:text-sm hover:bg-gray-100 transition duration-200"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m16.862 4.487 1.687-1.687a1.875 1.875 0 1 1 2.652 2.652L10.582 16.73a4.5 4.5 0 0 1-1.897 1.13L6 18.5l.64-2.685a4.5 4.5 0 0 1 1.13-1.897l9.092-9.431Z"
                            />
                        </svg>

                        <span>Edit Profile</span>
                    </Link>

                    {/* Logout */}
                    <button
                        type="button"
                        onClick={handlelogout}
                        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full border border-red-200 text-red-600 bg-white hover:bg-red-50 hover:border-red-300 active:scale-95 font-medium text-xs sm:text-sm transition-all duration-200"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M18 15l3-3m0 0-3-3m3 3H9"
                            />
                        </svg>

                        <span>Logout</span>
                    </button>

                </div>
            </div>
            </div>


            {/* Divider */}
            <div className="border-b border-gray-200 mt-6 sm:mt-8" />

            {/* Videos Section */}
            <section className="mt-6 sm:mt-8">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-5">
                    Videos
                </h2>

                {channelVideos.length > 0 ? (
                    <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                        {channelVideos.map((video) => (
                            <VideoCard
                                key={video._id}
                                video={video}
                                showActions={true}
                                onEdit={() => navigate(`/edit-video/${video._id}`, {state: { video }})}
                                onDelete={() => handleDelete(video._id)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-gray-100 rounded-xl p-6 sm:p-8 text-center">
                        <p className="text-sm text-gray-500">
                            No videos uploaded yet.
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
}

export default Profile;
