import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login.jsx"
import Register from "../pages/Register.jsx";
import Home from "../pages/Home.jsx"
import ProtectedRoute from "../components/ProtectedRoute.jsx"
import Profile from "../pages/Profile.jsx";
import LikedVideos from "../pages/LikedVideos.jsx";
import MainLayout from "../layouts/MainLayout.jsx";
import WatchVideo from "../pages/watchVideo.jsx";
import ChannelPage from "../pages/ChannelPage.jsx";
import VideoUpload from "../pages/VideoUpload.jsx";
import WatchHistory from "../pages/WatchHistory.jsx"
import Subscriptions from "../pages/Subscriptions.jsx"
import Playlists from "../pages/Playlists.jsx"
import EditProfile from "../pages/EditProfile.jsx";
import ViewPlaylist from "../pages/ViwePlaylist.jsx";
import SearchResults from "../pages/SearchResults.jsx";
import EditVideo from "../pages/EditVideo.jsx";

function AppRoutes(){
    return(

        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/video/:videoId" element={<WatchVideo />} />
            <Route path="/channel/:channelId" element={<ChannelPage />} />
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<SearchResults />}/>
                <Route path="/profile" element={
                    <ProtectedRoute>
                        <Profile/>
                    </ProtectedRoute>
                } />
                <Route path="/liked-videos" element={
                    <ProtectedRoute>
                        <LikedVideos/>
                    </ProtectedRoute>
                } />
                <Route path="/upload" element={
                    <ProtectedRoute>
                        <VideoUpload/>
                    </ProtectedRoute>
                } />
                <Route path="/watch-history" element={
                    <ProtectedRoute>
                        <WatchHistory/>
                    </ProtectedRoute>
                } />
                <Route path="/subscriptions" element={
                    <ProtectedRoute>
                        <Subscriptions/>
                    </ProtectedRoute>
                } />
                <Route path="/playlists" element={
                    <ProtectedRoute>
                        <Playlists/>
                    </ProtectedRoute>
                } />
                <Route path="/playlists/:playlistId" element={
                    <ProtectedRoute>
                        <ViewPlaylist/>
                    </ProtectedRoute>
                } />
                <Route path="/edit-profile" element={
                    <ProtectedRoute>
                        <EditProfile/>
                    </ProtectedRoute>
                } />
                <Route path="/edit-video/:videoId" element={
                    <ProtectedRoute>
                        <EditVideo/>
                    </ProtectedRoute>
                } />
            </Route>
        </Routes>
    )
}

export default AppRoutes