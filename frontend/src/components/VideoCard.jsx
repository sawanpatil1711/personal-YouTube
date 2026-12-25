

// import { formatDistanceToNow } from "date-fns";
// import { Link } from "react-router-dom";
// import { MoreVertical, Pencil, Trash2 } from "lucide-react";

// function VideoCard({ video, showActions = false, onEdit, onDelete }) {
//     return (
//         <div className="relative group w-full min-w-0">

//             {/* Video Link */}
//             <Link
//                 to={`/video/${video._id}`}
//                 className="block w-full min-w-0"
//             >
//                 <div className="
//                     w-full min-w-0
//                     border border-gray-200
//                     rounded-xl overflow-hidden
//                     bg-white shadow-sm
//                     hover:shadow-md
//                     transition-all duration-300
//                     hover:-translate-y-1
//                 ">

//                     {/* Thumbnail */}
//                     <div className="relative aspect-video bg-gray-100 overflow-hidden">
//                         <img
//                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                             src={video.thumbnail}
//                             alt={video.title}
//                             loading="lazy"
//                         />
//                     </div>

//                     {/* Details */}
//                     <div className="p-3 sm:p-4">
//                         <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm sm:text-base mb-1.5">
//                             {video.title}
//                         </h3>

//                         <p className="text-xs sm:text-sm text-gray-600 truncate">
//                             {video.creator?.username || "Unknown creator"}
//                         </p>

//                         <p className="text-[11px] sm:text-xs text-gray-400 mt-1">
//                             {video.views} views
//                             {" • "}
//                             {formatDistanceToNow(
//                                 new Date(video.createdAt),
//                                 { addSuffix: true }
//                             )}
//                         </p>
//                     </div>
//                 </div>
//             </Link>

//             {/* Owner Actions */}
//             {showActions && (
//                 <div className="absolute top-2 right-2 z-10">

//                     <div className="relative">
//                         <button
//                             onClick={(e) => {
//                                 e.stopPropagation();
//                                 // Toggle menu here
//                             }}
//                             className="p-2 rounded-full bg-black/70 text-white hover:bg-black transition"
//                         >
//                             <MoreVertical size={18} />
//                         </button>

//                         {/* Add dropdown menu here */}
//                     </div>

//                 </div>
//             )}
//         </div>
//     );
// }

// export default VideoCard;


import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import {
    MoreVertical,
    Pencil,
    Trash2
} from "lucide-react";

function VideoCard({
    video,
    showActions = false,
    onEdit,
    onDelete
}) {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <div className="relative group w-full min-w-0">

            {/* Video Link */}
            <Link
                to={`/video/${video._id}`}
                className="block w-full min-w-0"
            >
                <div className="
                    w-full min-w-0
                    border border-gray-200
                    rounded-xl overflow-hidden
                    bg-white shadow-sm
                    hover:shadow-md
                    transition-all duration-300
                    hover:-translate-y-1
                ">

                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gray-100 overflow-hidden">
                        <img
                            className="
                                w-full h-full object-cover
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
                            font-semibold text-gray-900
                            line-clamp-2 text-sm sm:text-base mb-1.5
                        ">
                            {video.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-600 truncate">
                            {video.creator?.username || "Unknown creator"}
                        </p>

                        <p className="text-[11px] sm:text-xs text-gray-400 mt-1">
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

            {/* Owner Actions */}
            {showActions && (
                <div className="absolute top-2 right-2 z-20">

                    {/* Three Dot Button */}
                    <button
                        type="button"
                        onClick={() => setShowMenu(prev => !prev)}
                        className="
                            p-2 rounded-full
                            bg-black/60 text-white
                            hover:bg-black/80
                            transition
                        "
                        aria-label="Video options"
                    >
                        <MoreVertical size={18} />
                    </button>

                    {/* Dropdown Menu */}
                    {showMenu && (
                        <div className="
                            absolute right-0 top-full mt-2
                            w-44
                            bg-white
                            rounded-xl
                            shadow-lg
                            border border-gray-200
                            py-1
                            overflow-hidden
                        ">

                            {/* Edit Video */}
                            <button
                                type="button"
                                onClick={() => {
                                    setShowMenu(false);
                                    onEdit?.();
                                }}
                                className="
                                    w-full flex items-center gap-3
                                    px-4 py-2.5
                                    text-sm text-gray-700
                                    hover:bg-gray-100
                                    transition
                                "
                            >
                                <Pencil size={16} />
                                <span>Edit Video</span>
                            </button>

                            {/* Delete Video */}
                            <button
                                type="button"
                                onClick={() => {
                                    setShowMenu(false);
                                    onDelete?.();
                                }}
                                className="
                                    w-full flex items-center gap-3
                                    px-4 py-2.5
                                    text-sm text-red-600
                                    hover:bg-red-50
                                    transition
                                "
                            >
                                <Trash2 size={16} />
                                <span>Delete Video</span>
                            </button>

                        </div>
                    )}

                </div>
            )}
        </div>
    );
}

export default VideoCard;
