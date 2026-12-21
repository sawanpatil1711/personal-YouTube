// import { useState, useEffect } from 'react'
// import { getPlaylist, createPlaylist, renamePlaylist, deletePlaylist } from '../features/playList/playListService'
// import PlaylistCard from '../components/PlaylistCard'


// function Playlists() {
//   const [playlists, setPlaylists] = useState([])

//   useEffect(()=>{
//     const fetchPlaylist = async () => {
//       try {
//         const response = await getPlaylist()
//         setPlaylists(response.data)
//       } catch (error) {
//         console.log("error while fetching playlists")
//       }
//     }
//     fetchPlaylist()
//   },[])

//   console.log("outside playlist ",playlists)

//   return (
//     <div>
//       <h1>Your Playlist</h1>
//       <div>
//         {
//           playlists.map((playlist)=>(
//             <PlaylistCard 
//             key={playlist._id}
//             playlist={playlist}
//             />
//           ))
//         }
//       </div>
//     </div>
//   )
// }

// export default Playlists



import { useState, useEffect } from "react";

import {
    getPlaylist,
    createPlaylist
} from "../features/playList/playListService";

import PlaylistCard from "../components/PlaylistCard";

function Playlists() {
    const [playlists, setPlaylists] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [playlistName, setPlaylistName] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPlaylist = async () => {
            try {
                const response = await getPlaylist();
                setPlaylists(response.data);
            } catch (error) {
                console.log("Error while fetching playlists", error);
            }
        };

        fetchPlaylist();
    }, []);

    // Create Playlist
    const handleCreatePlaylist = async (e) => {
        e.preventDefault();

        if (!playlistName.trim()) return;

        try {
            setLoading(true);

            const response = await createPlaylist(playlistName.trim());

            setPlaylists((prev) => [...prev, response.data]);

            setPlaylistName("");
            setShowCreateForm(false);

        } catch (error) {
            console.log("Error while creating playlist", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full min-w-0 bg-gray-50">

            <main className="max-w-7xl mx-auto w-full px-3 sm:px-5 lg:px-8 py-5 sm:py-7">

                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">

                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                            Your Playlists
                        </h1>

                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            Manage and organize your favorite videos.
                        </p>
                    </div>

                    {/* Create Button */}
                    <button
                        onClick={() => setShowCreateForm(!showCreateForm)}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 sm:px-5 py-2.5 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition duration-200"
                    >
                        <span className="text-lg leading-none">+</span>
                        Create Playlist
                    </button>
                </div>

                {/* Create Playlist Form */}
                {showCreateForm && (
                    <form
                        onSubmit={handleCreatePlaylist}
                        className="mb-6 sm:mb-8 p-4 sm:p-5 border border-gray-200 rounded-xl bg-white shadow-sm"
                    >
                        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                            Create New Playlist
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-3">

                            <input
                                type="text"
                                placeholder="Enter playlist name..."
                                value={playlistName}
                                onChange={(e) => setPlaylistName(e.target.value)}
                                className="w-full min-w-0 flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition duration-200 text-gray-900"
                                autoFocus
                            />

                            <div className="flex gap-2">
                                <button
                                    type="submit"
                                    disabled={loading || !playlistName.trim()}
                                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-gray-900 text-white font-medium text-sm hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                                >
                                    {loading ? "Creating..." : "Create"}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowCreateForm(false);
                                        setPlaylistName("");
                                    }}
                                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg border border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-100 transition duration-200"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </form>
                )}

                {/* Playlist Section */}
                <section>

                    {/* Playlist Count */}
                    {playlists.length > 0 && (
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                                All Playlists
                            </h2>

                            <span className="text-xs sm:text-sm text-gray-500">
                                {playlists.length} {playlists.length === 1 ? "Playlist" : "Playlists"}
                            </span>
                        </div>
                    )}

                    {/* Playlist Grid */}
                    {playlists.length > 0 ? (
                        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">

                            {playlists.map((playlist) => (
                                <PlaylistCard
                                    key={playlist._id}
                                    playlist={playlist}
                                />
                            ))}

                        </div>
                    ) : (
                        /* Empty State */
                        <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4 border border-gray-200 rounded-xl bg-white text-center">

                            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className="w-8 h-8 text-gray-500"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                                    />
                                </svg>
                            </div>

                            <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                                No Playlists Yet
                            </h2>

                            <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-sm">
                                Create your first playlist to organize your favorite videos and watch them anytime.
                            </p>

                            <button
                                onClick={() => setShowCreateForm(true)}
                                className="mt-5 px-5 py-2.5 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition duration-200"
                            >
                                + Create Your First Playlist
                            </button>

                        </div>
                    )}
                </section>

            </main>
        </div>
    );
}

export default Playlists;
