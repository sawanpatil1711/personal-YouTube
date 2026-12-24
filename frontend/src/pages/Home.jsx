import { useState, useEffect } from "react";
import VideoCard from "../components/VideoCard";
import { getAllVideos } from "../features/video/videoService.js";

function Home() {
    const [videos, setVideos] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
     const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                setLoading(true)
                const response = await getAllVideos({ page });

                setVideos(response.data.videos);
                setTotalPages(response.data.totalPages);

            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false)
            }
        };

        fetchVideos();
    }, [page]);

    console.log("total page", totalPages)

    return (
        // <div className="w-full px-3 sm:px-5 lg:px-6 py-4">
        //     <div className="
        //         grid
        //         grid-cols-1
        //         sm:grid-cols-2
        //         lg:grid-cols-3
        //         xl:grid-cols-4
        //         gap-x-4
        //         gap-y-8
        //     ">
        //         {videos.map((video) => (
        //             <VideoCard
        //                 key={video._id}
        //                 video={video}
        //             />
        //         ))}
        //     </div>
        // </div>
         <div className="w-full min-w-0 px-3 sm:px-5 lg:px-6 py-4">

            {/* Videos */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <p className="text-gray-500">Loading videos...</p>
                </div>
            ) : videos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                    {videos.map((video) => (
                        <VideoCard key={video._id} video={video} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-gray-500">
                    No videos found.
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-10">

                    <button
                        onClick={() => setPage(prev => prev - 1)}
                        disabled={page === 1 || loading}
                        className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                        Previous
                    </button>

                    <span className="text-sm font-medium text-gray-700">
                        Page {page} of {totalPages}
                    </span>

                    <button
                        onClick={() => setPage(prev => prev + 1)}
                        disabled={page === totalPages || loading}
                        className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                        Next
                    </button>

                </div>
            )}

        </div>
    );
}

export default Home;