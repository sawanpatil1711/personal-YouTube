// import { getVideoById, incrementViews, videoLike, videoLikeStatus } from "../features/video/videoService"
// import { useEffect, useState } from "react"
// import { useParams } from "react-router-dom"
// import { formatDistanceToNow } from "date-fns";
// import { useSelector } from "react-redux";
// import useRequireAuth from "../hook/useRequireAuth"
// import VideoPlayer from "../components/VideoPlayer"
// import LikeButton from "../components/LikeButton"
// import UserInfo from "../components/UserInfo";
// import CommentSection from "../components/CommentSection";
// import SubscribeButton from "../components/SubscribeButton";
// import { addToWatchHistory } from "../features/auth/authService";
// import AddToPlaylist from "../components/AddToPlaylist";
// import Navbar from "../components/Navbar";

// function WatchVideo(){
//     const [video, setvideo] = useState(null)
//     const [like, setlike] = useState({
//         likesCount: 0,
//         isLiked: false
//     })
//     const { videoId } = useParams()
//     const { isAuthenticated } = useSelector((state)=>state.auth)
//     const requireAuth = useRequireAuth()
//     // console.log("video id",videoId)
//     useEffect(() => {
//         const fetchVideo = async ()=>{
//             try {
//                 await incrementViews(videoId)
//                 const response = await getVideoById(videoId)
//                 await addToWatchHistory(videoId)
//                 setvideo(response.data)
//             } catch (error) {
//                 console.log('error fatching wathVideo data', error)
//             }
//         }
//         fetchVideo()
//     },[videoId])
//     useEffect(()=>{
//         const fetchLikeStatus = async ()=>{
//             try {
//                 const response = await videoLikeStatus(videoId)
//                 //console.log("videolike status", response)
//                 setlike(response.data)
//             } catch (error) {
//                 console.log('error fatching wathVideo data', error)
//             }
//         }
//         fetchLikeStatus()
//     }, [videoId, isAuthenticated])
//     if(!video){
//         return  <h1>loading...</h1>
//     }


//     const handleLike = async () => {
//         if (!requireAuth()) return;

//         try {
//             await videoLike(videoId)
//             const response = await videoLikeStatus(videoId)
//             setlike(response.data)
//         } catch (error) {
//             console.log("handelLike error message", error.response?.data?.message || error);
//         }
//     }
//     return (
//     <div className="min-h-screen bg-gray-50">

//         <Navbar/>

//         <div className="max-w-7xl mx-auto px-4 py-6 lg:px-8">
            
//             {/* Main Content */}
//             <div className="max-w-5xl mx-auto">

//                 {/* Video Player */}
//                 <div className="overflow-hidden rounded-xl bg-black shadow-sm">
//                     <VideoPlayer video={video} />
//                 </div>

//                 {/* Video Title */}
//                 <h1 className="mt-5 text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
//                     {video.title}
//                 </h1>

//                 {/* Creator and Like Button */}
//                 <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    
//                     <div className="min-w-0">
//                         <UserInfo creator={video.creator} />
//                     </div>

//                     <div className="flex shrink-0 items-center gap-4">
//                         <SubscribeButton creatorChannelId={video.creator._id}/>
//                     </div>

//                     <div>
//                         <LikeButton
//                             like={like}
//                             hendelLike={handleLike}
//                         />
//                     </div>

//                      <AddToPlaylist videoId={videoId} />
//                 </div>

//                 {/* Video Statistics */}
//                 <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-gray-600">
//                     <span className="font-semibold text-gray-800">
//                         {Number(video.views || 0).toLocaleString("en-IN")} views
//                     </span>

//                     <span className="text-gray-400">•</span>

//                     <span>
//                         {formatDistanceToNow(
//                             new Date(video.createdAt),
//                             { addSuffix: true }
//                         )}
//                     </span>
//                 </div>

//                 {/* Description */}
//                 <div className="mt-5 rounded-xl bg-gray-100 p-4 sm:p-5">
//                     <h2 className="mb-2 text-base font-semibold text-gray-900">
//                         Description
//                     </h2>

//                     <p className="whitespace-pre-wrap break-words text-sm leading-7 text-gray-700">
//                         {video.description || "No description available."}
//                     </p>
//                 </div>

//                 {/* Divider */}
//                 <div className="my-8 border-t border-gray-200" />

//                 {/* Comments */}
//                 <section className="pb-10">
//                     <h2 className="mb-5 text-xl font-bold text-gray-900">
//                         Comments
//                     </h2>

//                     <CommentSection videoId={videoId} />
//                 </section>

//             </div>
//         </div>
//     </div>
// );
// }

// export default WatchVideo



import { getVideoById, incrementViews, videoLike, videoLikeStatus } from "../features/video/videoService";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { useSelector } from "react-redux";
import useRequireAuth from "../hook/useRequireAuth";
import toast from "react-hot-toast";

import VideoPlayer from "../components/VideoPlayer";
import LikeButton from "../components/LikeButton";
import UserInfo from "../components/UserInfo";
import CommentSection from "../components/CommentSection";
import SubscribeButton from "../components/SubscribeButton";
import { addToWatchHistory } from "../features/auth/authService";
import AddToPlaylist from "../components/AddToPlaylist";
import Navbar from "../components/Navbar";

function WatchVideo() {
    const [video, setvideo] = useState(null);
    const [like, setlike] = useState({
        likesCount: 0,
        isLiked: false
    });

    const { videoId } = useParams();
    const { isAuthenticated } = useSelector((state) => state.auth);
    const requireAuth = useRequireAuth();

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                await incrementViews(videoId);
                const response = await getVideoById(videoId);
                setvideo(response.data);
            } catch (error) {
                console.log("Error fetching watch video data", error);
            }
        };

        fetchVideo();
    }, [videoId]);

    useEffect(() => {
        if (!isAuthenticated) {
            setlike({
                likesCount: 0,
                isLiked: false
            });
            return;
        }
        const fetchLikeStatus = async () => {
            try {
                await addToWatchHistory(videoId);
                const response = await videoLikeStatus(videoId);
                setlike(response.data);
            } catch (error) {
                console.log("Error fetching video like status", error);
            }
        };

        fetchLikeStatus();
    }, [videoId, isAuthenticated]);

    const handleLike = async () => {
        if (!isAuthenticated) {
        toast.error("Please login first");
        return;
        }

        try {
            await videoLike(videoId);
            const response = await videoLikeStatus(videoId);
            setlike(response.data);
        } catch (error) {
            console.log(
                "Handle like error",
                error.response?.data?.message || error
            );
        }
    };

    if (!video) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <p className="text-sm text-gray-500">Loading video...</p>
            </div>
        );
    }

    // console.log("watch video",video.creator)
    return (
        <div className="min-h-screen w-full min-w-0 bg-gray-50">

            <Navbar />

            <div className="w-full max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-6">

                <div className="max-w-5xl mx-auto min-w-0">

                    {/* Video Player */}
                    <div className="
                        overflow-hidden
                        rounded-xl sm:rounded-2xl
                        bg-black
                        shadow-sm
                    ">
                        <VideoPlayer video={video} />
                    </div>

                    {/* Video Title */}
                    <h1 className="
                        mt-4 sm:mt-5
                        text-lg sm:text-xl md:text-2xl
                        font-bold
                        text-gray-900
                        leading-snug
                        break-words
                    ">
                        {video.title}
                    </h1>

                    {/* Creator and Action Buttons */}
                    <div className="
                        mt-4 sm:mt-5
                        flex flex-col
                        gap-4
                    ">

                        {/* Creator + Actions */}
                        <div className="
                            flex flex-col
                            sm:flex-row
                            sm:items-center
                            sm:justify-between
                            gap-3 sm:gap-4
                        ">

                            {/* Creator */}
                            <div className="min-w-0">
                                <UserInfo creator={video.creator} />
                            </div>
                           

                            {/* Action Buttons */}
                            <div className="
                                flex flex-wrap
                                items-center
                                gap-2
                                sm:justify-end
                            ">

                                {/* Subscribe */}
                                <div className="
                                    shrink-0
                                    [&_button]:!text-xs
                                    [&_button]:!px-4
                                    [&_button]:!py-2
                                ">
                                    <SubscribeButton
                                        creatorChannelId={video.creator._id}
                                    />
                                </div>

                                {/* Like */}
                                <div className="
                                    flex items-center
                                    justify-center
                                    rounded-full
                                    bg-gray-100
                                    hover:bg-gray-200
                                    transition
                                    px-2 sm:px-3
                                    py-1
                                    [&_button]:!text-xs
                                ">
                                    <LikeButton
                                        like={like}
                                        hendelLike={handleLike}
                                    />
                                </div>

                                {/* Add to Playlist */}
                                <div className="
                                    shrink-0
                                    flex items-center
                                    justify-center
                                    rounded-full
                                    border border-gray-200
                                    bg-white
                                    hover:bg-gray-100
                                    transition
                                    px-2 sm:px-3
                                    py-1
                                ">
                                    <AddToPlaylist videoId={videoId} />
                                </div>

                            </div>
                        </div>

                    </div>

                    {/* Video Statistics */}
                    <div className="
                        mt-4
                        flex flex-wrap items-center gap-2
                        text-xs sm:text-sm
                        text-gray-500
                    ">
                        <span className="font-semibold text-gray-800">
                            {Number(video.views || 0).toLocaleString("en-IN")} views
                        </span>

                        <span className="text-gray-400">•</span>

                        <span>
                            {formatDistanceToNow(
                                new Date(video.createdAt),
                                { addSuffix: true }
                            )}
                        </span>
                    </div>

                    {/* Description */}
                    <div className="
                        mt-4 sm:mt-5
                        rounded-xl
                        bg-gray-100
                        p-3 sm:p-5
                    ">
                        <h2 className="
                            mb-2
                            text-sm sm:text-base
                            font-semibold
                            text-gray-900
                        ">
                            Description
                        </h2>

                        <p className="
                            whitespace-pre-wrap
                            break-words
                            text-xs sm:text-sm
                            leading-6 sm:leading-7
                            text-gray-700
                        ">
                            {video.description || "No description available."}
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="my-6 sm:my-8 border-t border-gray-200" />

                    {/* Comments */}
                    <section className="pb-8 sm:pb-10">
                        <CommentSection videoId={videoId} />
                    </section>

                </div>
            </div>
        </div>
    );
}

export default WatchVideo;
