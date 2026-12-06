import { useState, useEffect } from "react";
import { useSelector } from "react-redux"
import { getChannelVideos } from "../features/video/videoService.js"
import VideoCard from "../components/VideoCard.jsx";
import { Link } from "react-router-dom";

function Profile() {
    const { user } = useSelector((state) => state.auth)
    const [channelVideos, setChannelVideos] = useState([])

    useEffect(() => {
        const fetchChannelVideos = async () => {
            try {
                const response = await getChannelVideos(user?._id)
                setChannelVideos(response.data.videos)
            } catch (error) {
                console.log("error while fetching video", error)
            }
        }
        fetchChannelVideos()
    }, [user?._id])
    return (
        <div className="max-w-7xl mx-auto px-4 py-6">

            {/* Cover Image */}
            <div className="relative">
                <img
                    src={user?.coverImage}
                    alt="cover"
                    className="w-full h-56 md:h-72 object-cover rounded-2xl shadow-md"
                />
            </div>

            {/* Channel Info */}
            
            <div className="flex flex-col md:flex-row items-center md:items-end gap-5 mt-[-40px] md:mt-[-50px] relative z-10">

                {/* Profile Avatar */}
                <img
                    src={user?.avatar}
                    alt={user?.username}
                    className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-white shadow-lg object-cover bg-white"
                />

                {/* User Details */}
                <div className="text-center md:text-left flex-1">
                    <h1 className="text-3xl font-bold text-gray-900">
                        {user?.username}
                    </h1>

                    <p className="text-gray-600 mt-1">
                        {user?.fullname}
                    </p>
                </div>

                {/* Edit Profile Button */}
                
                <Link
                    to="/edit-profile"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                    text-gray-700 font-medium text-sm
                    hover:bg-gray-100 transition duration-200 border border-gray-200"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.8}
                        stroke="currentColor"
                        className="w-4 h-4"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m16.862 4.487 1.687-1.687a1.875 1.875 0 1 1 2.652 2.652L10.582 16.73a4.5 4.5 0 0 1-1.897 1.13L6 18.5l.64-2.685a4.5 4.5 0 0 1 1.13-1.897l9.092-9.431Z"
                        />
                    </svg>
                    Edit Profile
                </Link>

            </div>


            {/* Divider */}
            <div className="border-b mt-6"></div>

            {/* Videos Section */}
            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-6">
                    Videos
                </h2>

                {
                    channelVideos.length > 0 ? (
                        <div  className="grid grid-cols-3 gap-4">
                            {
                                channelVideos.map((video) => (
                                    <VideoCard
                                        key={video._id}
                                        video={video}
                                    />
                                ))
                            }
                        </div>
                    ) : (
                        <div className="bg-gray-100 rounded-xl p-8 text-center">
                            <p className="text-gray-500 text-lg">
                                No videos uploaded yet.
                            </p>
                        </div>
                    )
                }
            </div>
        </div>
    );
}

export default Profile