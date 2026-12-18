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



import { useState, useEffect } from 'react'
import { getPlaylist, createPlaylist } from '../features/playList/playListService'
import PlaylistCard from '../components/PlaylistCard'

function Playlists() {
  const [playlists, setPlaylists] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [playlistName, setPlaylistName] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        const response = await getPlaylist()
        setPlaylists(response.data)
      } catch (error) {
        console.log("Error while fetching playlists", error)
      }
    }

    fetchPlaylist()
  }, [])

  // Create Playlist
  const handleCreatePlaylist = async (e) => {
    e.preventDefault()

    if (!playlistName.trim()) return

    try {
      setLoading(true)

      const response = await createPlaylist(playlistName.trim())

      // Add newly created playlist to the list
      const newPlaylist = response.data

      setPlaylists((prev) => [...prev, newPlaylist])

      setPlaylistName('')
      setShowCreateForm(false)

    } catch (error) {
      console.log("Error while creating playlist", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Your Playlists
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage and organize your favorite videos.
          </p>
        </div>

        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 transition-colors duration-200 shadow-sm"
        >
          + Create Playlist
        </button>

      </div>

      {/* Create Playlist Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreatePlaylist}
          className="mb-8 p-5 border border-gray-200 rounded-xl bg-white shadow-sm"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Create New Playlist
          </h2>

          <div className="flex flex-col sm:flex-row gap-3">

            <input
              type="text"
              placeholder="Enter playlist name..."
              value={playlistName}
              onChange={(e) => setPlaylistName(e.target.value)}
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 text-gray-900"
              autoFocus
            />

            <button
              type="submit"
              disabled={loading || !playlistName.trim()}
              className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading ? "Creating..." : "Create"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false)
                setPlaylistName('')
              }}
              className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-100 transition-colors duration-200"
            >
              Cancel
            </button>

          </div>
        </form>
      )}

      {/* Playlist List */}
      <div>

        {playlists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {playlists.map((playlist) => (
              <PlaylistCard
                key={playlist._id}
                playlist={playlist}
              />
            ))}

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 border border-gray-200 rounded-xl bg-white">

            <h2 className="text-lg font-semibold text-gray-900">
              No Playlists Yet
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Create your first playlist to organize your videos.
            </p>

            <button
              onClick={() => setShowCreateForm(true)}
              className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Create Your First Playlist
            </button>

          </div>
        )}

      </div>

    </div>
  )
}

export default Playlists
