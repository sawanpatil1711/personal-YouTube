
import { useEffect, useState } from "react";

import { getUserWatchHistory } from "../features/auth/authService.js";
import VideoCard from "../components/VideoCard.jsx";

const WatchHistory = () => {
    const [watchedVideo, setWatchedVideo] = useState([]);

    useEffect(() => {
        const fetchWatchHistory = async () => {
            try {
                const response = await getUserWatchHistory();
                setWatchedVideo(response.data);
            } catch (error) {
                console.log("Error while fetching watch history", error);
            }
        };

        fetchWatchHistory();
    }, []);

    return (
        <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-6">

            {/* Page Heading */}
            <div className="mb-5 sm:mb-6">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Watch History
                </h1>

                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Videos you've watched recently
                </p>
            </div>

            {/* Watch History Videos */}
            {watchedVideo.length > 0 ? (
                <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                    {watchedVideo.map((video) => (
                        <VideoCard
                            key={video._id}
                            video={video}
                        />
                    ))}
                </div>
            ) : (
                <div className="bg-gray-100 rounded-xl p-6 sm:p-8 text-center">
                    <p className="text-sm sm:text-base text-gray-500">
                        No watched videos found.
                    </p>
                </div>
            )}
        </div>
    );
};

export default WatchHistory;
