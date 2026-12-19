import { useState } from "react";
import { Link } from "react-router-dom";
import { addToPlaylist, getPlaylist } from "../features/playList/playListService";
import useRequireAuth from "../hook/useRequireAuth";
import toast from "react-hot-toast";


function AddToPlaylist({ videoId }) {
    const requireAuth = useRequireAuth();
    const [playlists, setPlaylists] = useState([]);
    const [showPlaylists, setShowPlaylists] = useState(false);
    const [loading, setLoading] = useState(false);
    const [addingPlaylistId, setAddingPlaylistId] = useState(null);

    const handleShowPlaylists = async () => {
        if (!requireAuth()) return;

        if (showPlaylists) {
            setShowPlaylists(false);
            return;
        }

        setShowPlaylists(true);

        try {
            setLoading(true);

            const response = await getPlaylist();
            setPlaylists(response.data || []);

        } catch (error) {
            console.error(
                "Error fetching playlists:",
                error.response?.data?.message || error
            );
        } finally {
            setLoading(false);
        }
    };

    const handleAddToPlaylist = async (playlistId) => {
        if (!requireAuth()) return;

        try {
            setAddingPlaylistId(playlistId);

            await addToPlaylist(videoId, playlistId);

            toast.success("Video added to playlist successfully!");

            setShowPlaylists(false);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to add video to playlist."
            );
        } finally {
            setAddingPlaylistId(null);
        }
    };

    return (
        <div className="relative">

            {/* Add to Playlist Button */}
            <button
                onClick={handleShowPlaylists}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.8}
                    stroke="currentColor"
                    className="w-5 h-5"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 5v14m-7-7h14"
                    />
                </svg>

                Add to Playlist
            </button>

            {/* Playlist Dropdown */}
            {showPlaylists && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">

                    <div className="px-4 py-3 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-900 text-sm">
                            Save to playlist
                        </h3>
                    </div>

                    {loading ? (
                        <p className="p-4 text-sm text-gray-500 text-center">
                            Loading playlists...
                        </p>
                    ) : playlists.length > 0 ? (
                        <div className="max-h-60 overflow-y-auto py-1">

                            {playlists.map((playlist) => (
                                <button
                                    key={playlist._id}
                                    onClick={() =>
                                        handleAddToPlaylist(playlist._id)
                                    }
                                    disabled={addingPlaylistId !== null}
                                    className="w-full flex items-center justify-between px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                                >
                                    <span className="truncate">
                                        {playlist.name}
                                    </span>

                                    {addingPlaylistId === playlist._id ? (
                                        <span className="text-xs text-blue-600">
                                            Adding...
                                        </span>
                                    ) : (
                                        <span className="text-gray-400">
                                            +
                                        </span>
                                    )}
                                </button>
                            ))}

                        </div>
                    ) : (
                        <div className="p-4 text-center">
                            <p className="text-sm text-gray-500">
                                You haven't created any playlists yet.
                            </p>

                            <Link
                                to="/playlists"
                                className="inline-block mt-3 text-sm font-medium text-blue-600 hover:text-blue-700"
                            >
                                Create Playlist
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default AddToPlaylist;
