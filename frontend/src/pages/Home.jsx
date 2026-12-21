import { useState, useEffect } from "react";
import VideoCard from "../components/VideoCard";
import { getAllVideos } from "../features/video/videoService.js";

function Home() {
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const response = await getAllVideos();
                setVideos(response.data.videos);
            } catch (error) {
                console.error("Error fetching videos:", error);
            }
        };

        fetchVideos();
    }, []);

    return (
        <div className="w-full px-3 sm:px-5 lg:px-6 py-4">
            <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
                gap-x-4
                gap-y-8
            ">
                {videos.map((video) => (
                    <VideoCard
                        key={video._id}
                        video={video}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;