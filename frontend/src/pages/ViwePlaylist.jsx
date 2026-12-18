
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import VideoCard from '../components/VideoCard'
import {
  getPlaylistById,
  removeFromPlaylist
} from '../features/playList/playListService'

function ViewPlaylist() {

  const { playlistId } = useParams()

  const [playlist, setPlaylist] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch Playlist
  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        setLoading(true)

        const response = await getPlaylistById(playlistId)

        setPlaylist(response.data || [])

      } catch (error) {
        console.log("Error while fetching playlist", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPlaylist()
  }, [playlistId])


  // Remove Video From Playlist
  const handleRemoveVideo = async (videoId) => {
    try {
      await removeFromPlaylist(videoId, playlistId)

      setPlaylist((prev) =>
        prev.filter((item) => item.videos?._id !== videoId)
      )

    } catch (error) {
      console.log("Error while removing video from playlist", error)
    }
  }


  // Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-gray-500">Loading playlist...</p>
      </div>
    )
  }


  // Playlist Details
  const playlistName = playlist[0]?.name || "Playlist"


  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Playlist Header */}
      <div className="mb-8">

        <Link
          to="/playlists"
          className="text-sm text-gray-500 hover:text-blue-600 transition-colors duration-200"
        >
          ← Back to Playlists
        </Link>

        <div className="mt-5">
          <h1 className="text-2xl font-bold text-gray-900">
            {playlistName}
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            {playlist.length} {playlist.length === 1 ? "video" : "videos"}
          </p>
        </div>

      </div>


      {/* Playlist Videos */}
      {playlist.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

          {playlist.map((item) => {

            const video = item.videos

            if (!video) return null

            // Your API returns creator as an array
            const formattedVideo = {
              ...video,
              creator: Array.isArray(video.creator)
                ? video.creator[0]
                : video.creator
            }

            return (
              <div key={video._id} className="relative">

                <VideoCard video={formattedVideo} />

                {/* Remove Button */}
                <div className="mt-2 flex justify-end">
  <button
    onClick={() => handleRemoveVideo(video._id)}
    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      className="w-4 h-4"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 7h12M9 7V4h6v3m-7 0 1 13h6l1-13"
      />
    </svg>
    Remove
  </button>
</div>

              </div>
            )
          })}

        </div>

      ) : (

        /* Empty Playlist */
        <div className="flex flex-col items-center justify-center py-20 border border-gray-200 rounded-xl bg-white">

          <h2 className="text-lg font-semibold text-gray-900">
            This playlist is empty
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Add some videos to watch them later.
          </p>

          <Link
            to="/"
            className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            Explore Videos
          </Link>

        </div>

      )}

    </div>
  )
}

export default ViewPlaylist
