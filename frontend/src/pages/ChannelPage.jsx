
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import { getChannelProfile } from "../features/auth/authService.js";
import { getChannelVideos } from "../features/video/videoService.js";

import SubscribeButton from "../components/SubscribeButton.jsx";
import VideoCard from "../components/VideoCard.jsx";
import Navbar from "../components/Navbar.jsx";

function ChannelPage() {
    const { channelId } = useParams();

    const [channelProfile, setChannelProfile] = useState(null);
    const [channelVideos, setChannelVideos] = useState([]);

    useEffect(() => {
        const fetchChannelData = async () => {
            try {
                const profileResponse = await getChannelProfile(channelId);
                setChannelProfile(profileResponse.data);

                const videosResponse = await getChannelVideos(channelId);
                setChannelVideos(videosResponse.data.videos);
            } catch (error) {
                console.error(
                    "Error fetching channel data:",
                    error.response?.data?.message || error
                );
            }
        };

        fetchChannelData();
    }, [channelId]);

    if (!channelProfile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <p className="text-sm text-gray-500">Loading channel...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full min-w-0 bg-gray-50">
            <Navbar />

            <main className="max-w-7xl mx-auto w-full px-3 sm:px-5 lg:px-8 py-4 sm:py-6">

                {/* Cover Image */}
                <div className="w-full">
                    <img
                        src={channelProfile.coverImage}
                        alt="Channel cover"
                        className="w-full h-28 sm:h-40 md:h-52 lg:h-64 object-cover rounded-xl sm:rounded-2xl"
                    />
                </div>

                {/* Channel Header */}
                <div className="mt-5 sm:mt-7 flex items-center gap-3 sm:gap-5 md:gap-6">

                    {/* Channel Avatar */}
                    <img
                        src={channelProfile.avatar}
                        alt={channelProfile.username}
                        className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full object-cover border border-gray-200 shadow-sm shrink-0"
                    />

                    {/* Channel Details + Subscribe */}
                    <div className="flex-1 min-w-0 flex items-center justify-between gap-2 sm:gap-4">

                        {/* Channel Details */}
                        <div className="min-w-0 flex-1">
                            <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 truncate">
                                {channelProfile.username}
                            </h1>

                            <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1 truncate">
                                {channelProfile.fullname}
                            </p>

                            <p className="text-xs sm:text-sm text-gray-500 mt-1">
                                {Number(channelProfile.subscribersCount || 0).toLocaleString("en-IN")} subscribers
                            </p>
                        </div>

                        {/* Subscribe Button */}
                        <div className="shrink-0">
                            <SubscribeButton
                                creatorChannelId={channelProfile._id}
                            />
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-b border-gray-200 mt-6 sm:mt-8" />

                {/* Videos */}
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
            </main>
        </div>
    );
}

export default ChannelPage;
