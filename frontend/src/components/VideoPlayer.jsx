
function VideoPlayer({ video }) {
    return (
        <video
            key={video._id}
            controls
            playsInline
            preload="metadata"
            className="block w-full aspect-video bg-black rounded-lg"
        >
            <source
                src={video.videoFile}
                type="video/mp4"
            />
            Your browser does not support HTML video.
        </video>
    );
}

export default VideoPlayer;
