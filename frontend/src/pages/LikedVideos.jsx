
import { useState, useEffect } from "react";

import { videoLikedByUser } from "../features/video/videoService";
import VideoCard from "../components/VideoCard";

function LikedVideos() {
    const [likedVideos, setLikedVideos] = useState([]);

    useEffect(() => {
        const fetchLikedVideos = async () => {
            try {
                const response = await videoLikedByUser();
                setLikedVideos(response.data.map((like) => like.video));
            } catch (error) {
                console.log("Error fetching liked videos", error);
            }
        };

        fetchLikedVideos();
    }, []);

    return (
        <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-6">

            {/* Page Heading */}
            <div className="mb-5 sm:mb-6">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Liked Videos
                </h1>

                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Videos you've liked
                </p>
            </div>

            {/* Liked Videos Grid */}
            {likedVideos.length > 0 ? (
                <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                    {likedVideos.map((video) => (
                        video && (
                            <VideoCard
                                key={video._id}
                                video={video}
                            />
                        )
                    ))}
                </div>
            ) : (
                <div className="bg-gray-100 rounded-xl p-6 sm:p-8 text-center">
                    <p className="text-sm sm:text-base text-gray-500">
                        No liked videos found.
                    </p>
                </div>
            )}
        </div>
    );
}

export default LikedVideos;
