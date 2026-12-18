import api from "../../api/axios";

export const createPlaylist = async (playlistName) => {
    const response = await api.post('playlists/createPlaylist', {
        name: playlistName
    })

    return response.data
}

export const getPlaylist = async () => {
    const response = await api.get('playlists/')
    return response.data
}

export const getPlaylistById = async (playlistId) => {
     const response = await api.get(`playlists/${playlistId}`)
    return response.data
}

export const renamePlaylist = async (playlistId, name) => {
    const response = await api.patch(`playlists/${playlistId}`, {name})
    return response.data
}

export const deletePlaylist = async (playlistId) => {
    const response = await api.delete(`playlists/${playlistId}`)
    return response.data
}

export const addToPlaylist = async (videoId, playlistId) => {
    const response = await api.patch(`playlists/add/${videoId}/${playlistId}`)
    return response.data
}


export const removeFromPlaylist = async (videoId, playlistId) => {
    const response = await api.patch(`playlists/remove/${videoId}/${playlistId}`)
    return response.data
}