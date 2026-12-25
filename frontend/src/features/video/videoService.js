import api from "../../api/axios";

export const getAllVideos = async (params = {}) => {
    const response = await api.get("/videos", {
        params,
    });

    return response.data;
};

export const getVideoById = async (videoId) => {
    const response = await api.get(`/videos/${videoId}`)
    return response.data
}

export const incrementViews = async (videoId) => {
    await api.patch(`/videos/${videoId}/views`)
}

export const videoLike = async (videoId) => {
    
    const response = await api.post(`/likes/v/${videoId}`)
    return response.data
    
}

export const videoLikeStatus = async (videoId) => {
    const response = await api.get(`/likes/v/${videoId}/status`)
    return response.data
}

export const videoLikedByUser = async () => {
    const response = await api.get("/likes/videos")
    return response.data
}

export const getChannelVideos = async (channelId) => {
    const response = await api.get(`/videos?userId=${channelId}`)
    return response.data
}

export const uploadVideo = async (formData) => {
    const response = await api.post(`/videos/uploadVideo`, formData)
    return response.data
}

export const updateVideo = async (videoId, formData) => {
    const response = await api.patch(`/videos/${videoId}`, formData)
    return response.data
}

export const deleteVideo = async (videoId) => {
    const response = await api.delete(`/videos/${videoId}`)
    return response.data
}