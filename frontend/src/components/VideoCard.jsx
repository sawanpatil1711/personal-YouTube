
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";

function VideoCard({ video, showActions = false }) {
    return (
        <Link
            to={`/video/${video._id}`}
            className="block w-full min-w-0"
        >
            <div className="
                group
                w-full min-w-0
                border border-gray-200
                rounded-xl
                overflow-hidden
                bg-white
                shadow-sm
                hover:shadow-md
                transition-all duration-300
                hover:-translate-y-1
                cursor-pointer
            ">

                {/* Video Thumbnail */}
                <div className="
                    relative
                    aspect-video
                    w-full
                    bg-gray-100
                    overflow-hidden
                ">
                    <img
                        className="
                            w-full h-full
                            object-cover
                            group-hover:scale-105
                            transition-transform duration-300
                        "
                        src={video.thumbnail}
                        alt={video.title}
                        loading="lazy"
                    />
                </div>

                {/* Video Details */}
                <div className="p-3 sm:p-4">

                    <h3 className="
                        font-semibold
                        text-gray-900
                        line-clamp-2
                        leading-snug
                        text-sm sm:text-base
                        mb-1.5
                        group-hover:text-blue-600
                        transition-colors duration-200
                    ">
                        {video.title}
                    </h3>

                    <p className="
                        text-xs sm:text-sm
                        font-medium
                        text-gray-600
                        truncate
                        hover:text-gray-900
                        transition-colors
                    ">
                        {video.creator?.username || "Unknown creator"}
                    </p>

                    <p className="
                        text-[11px] sm:text-xs
                        text-gray-400
                        mt-1
                        leading-relaxed
                    ">
                        {video.views} views
                        {" • "}
                        {formatDistanceToNow(
                            new Date(video.createdAt),
                            { addSuffix: true }
                        )}
                    </p>

                </div>
            </div>
        </Link>
    );
}

export default VideoCard;
