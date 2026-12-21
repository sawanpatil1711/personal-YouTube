
import { Link } from "react-router-dom";
import { useState } from "react";
import {
    renamePlaylist,
    deletePlaylist
} from "../features/playList/playListService";

function PlaylistCard({ playlist }) {
    const [playlistName, setPlaylistName] = useState(playlist.name);
    const [editPlaylist, setEditPlaylist] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleUpdate = async () => {
        if (!playlistName.trim()) return;

        try {
            setLoading(true);
            await renamePlaylist(playlist._id, playlistName.trim());
            setEditPlaylist(false);
        } catch (error) {
            console.log("Error while updating playlist name", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this playlist?"
        );

        if (!confirmDelete) return;

        try {
            await deletePlaylist(playlist._id);
        } catch (error) {
            console.log("Error while deleting playlist", error);
        }
    };

    return (
        <div className="
            group w-full min-w-0
            rounded-xl
            border border-gray-200
            bg-white
            p-3 sm:p-4
            shadow-sm
            hover:shadow-md
            hover:border-gray-300
            transition-all duration-200
        ">
            {editPlaylist ? (
                <div className="space-y-3">
                    <input
                        type="text"
                        value={playlistName}
                        onChange={(e) => setPlaylistName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleUpdate();

                            if (e.key === "Escape") {
                                setPlaylistName(playlist.name);
                                setEditPlaylist(false);
                            }
                        }}
                        autoFocus
                        className="
                            w-full min-w-0
                            px-3 py-2.5
                            text-sm text-gray-900
                            border border-gray-300
                            rounded-lg
                            outline-none
                            focus:border-blue-500
                            focus:ring-2 focus:ring-blue-100
                        "
                    />

                    <div className="flex gap-2">
                        <button
                            onClick={handleUpdate}
                            disabled={!playlistName.trim() || loading}
                            className="
                                flex-1 px-3 py-2
                                rounded-lg
                                bg-gray-900 text-white
                                text-sm font-medium
                                hover:bg-gray-700
                                disabled:opacity-50
                                transition
                            "
                        >
                            {loading ? "Saving..." : "Save"}
                        </button>

                        <button
                            onClick={() => {
                                setPlaylistName(playlist.name);
                                setEditPlaylist(false);
                            }}
                            disabled={loading}
                            className="
                                flex-1 px-3 py-2
                                rounded-lg
                                border border-gray-200
                                text-gray-600
                                text-sm font-medium
                                hover:bg-gray-100
                                transition
                            "
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    {/* Playlist Details */}
                    <div className="
                        flex flex-col
                        gap-3
                    ">
                        <div className="min-w-0">
                            <Link to={`/playlists/${playlist._id}`}>
                                <h3 className="
                                    text-sm sm:text-base
                                    font-semibold
                                    text-gray-900
                                    truncate
                                    hover:text-blue-600
                                    transition-colors
                                ">
                                    {playlistName}
                                </h3>
                            </Link>

                            <p className="
                                mt-1
                                text-xs sm:text-sm
                                text-gray-500
                            ">
                                {playlist.videos?.length || 0} videos
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="
                            flex items-center gap-2
                            pt-3
                            border-t border-gray-100
                        ">
                            <button
                                onClick={() => setEditPlaylist(true)}
                                className="
                                    flex-1
                                    flex items-center justify-center gap-1.5
                                    px-3 py-2
                                    rounded-lg
                                    bg-gray-100
                                    text-gray-700
                                    text-xs sm:text-sm font-medium
                                    hover:bg-gray-200
                                    transition
                                "
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                                </svg>
                                Edit
                            </button>

                            <button
                                onClick={handleDelete}
                                className="
                                    flex-1
                                    flex items-center justify-center gap-1.5
                                    px-3 py-2
                                    rounded-lg
                                    bg-red-50
                                    text-red-600
                                    text-xs sm:text-sm font-medium
                                    hover:bg-red-100
                                    transition
                                "
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M3 6h18" />
                                    <path d="M8 6V4h8v2" />
                                    <path d="m19 6-1 14H6L5 6" />
                                    <path d="M10 11v5M14 11v5" />
                                </svg>
                                Delete
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default PlaylistCard;
