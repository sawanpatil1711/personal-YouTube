import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import VideoCard from "../components/VideoCard";
import { getAllVideos } from "../features/video/videoService.js";

function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                setLoading(true);

                const response = await getAllVideos({
                    query,
                    page: 1,
                    limit: 10,
                });

                setVideos(response.data.videos);
            } catch (error) {
                console.error("Error searching videos:", error);
            } finally {
                setLoading(false);
            }
        };

        if (query.trim()) {
            fetchVideos();
        } else {
            setVideos([]);
        }
    }, [query]);

    return (
        <div className="w-full min-w-0 px-3 sm:px-5 lg:px-6 py-4">

            {loading ? (
                <p className="text-gray-500">Searching videos...</p>
            ) : videos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                    {videos.map((video) => (
                        <VideoCard key={video._id} video={video} />
                    ))}
                </div>
            ) : (
                <p className="text-gray-500">
                    No videos found for "{query}".
                </p>
            )}
        </div>
    );
}

export default SearchResults;