
import { Link } from "react-router-dom"
import { useState } from "react"
import { renamePlaylist, deletePlaylist } from "../features/playList/playListService"

function PlaylistCard({ playlist }) {

  const [playlistName, setPlaylistName] = useState(playlist.name)
  const [editPlaylist, setEditPlaylist] = useState(false)

  const handleUpdate = async () => {
    try {
      await renamePlaylist(playlist._id, playlistName)
      setEditPlaylist(false)
    } catch (error) {
      console.log("Error while updating playlist name", error)
    }
  }

  const handleDelete = async () => {
    try {
      await deletePlaylist(playlist._id)
    } catch (error) {
      console.log("Error while deleting playlist", error)
    }
  }

  return (
    <div className="border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-300 p-4">

      {editPlaylist ? (
        <div className="flex flex-col gap-3">

          <input
            type="text"
            value={playlistName}
            onChange={(e) => setPlaylistName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 text-gray-900"
            autoFocus
          />

          <div className="flex items-center gap-2">
            <button
              onClick={handleUpdate}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Save
            </button>

            <button
              onClick={() => {
                setPlaylistName(playlist.name)
                setEditPlaylist(false)
              }}
              className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-100 transition-colors duration-200"
            >
              Cancel
            </button>
          </div>

        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">

          <Link
            to={`/playlists/${playlist._id}`}
            className="flex-1 min-w-0"
          >
            <h3 className="font-semibold text-gray-900 text-base truncate hover:text-blue-600 transition-colors duration-200">
              {playlistName}
            </h3>
          </Link>

          <div className="flex items-center gap-2 shrink-0">

            <button
              onClick={() => setEditPlaylist(true)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
            >
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
            >
              Delete
            </button>

          </div>
        </div>
      )}

    </div>
  )
}

export default PlaylistCard
