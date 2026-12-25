
import { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { getVideoById, updateVideo } from "../features/video/videoService";

function EditVideo() {
    const { videoId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const [video, setVideo] = useState(location.state?.video || null);
    const [loading, setLoading] = useState(!location.state?.video);
    const [thumbnailPreview, setThumbnailPreview] = useState(
        location.state?.video?.thumbnail || ""
    );

    const {
        register,
        handleSubmit,
        reset,
        formState: { isSubmitting }
    } = useForm();

    // Fetch video if user refreshes or directly opens the URL
    useEffect(() => {
        const fetchVideo = async () => {
            try {
                let videoData = location.state?.video;

                if (!videoData) {
                    const response = await getVideoById(videoId);
                    videoData = response.data;
                }

                setVideo(videoData);
                setThumbnailPreview(videoData.thumbnail);

                reset({
                    title: videoData.title,
                    description: videoData.description,
                    isPublic: String(videoData.isPublic)
                });

            } catch (error) {
                toast.error("Failed to load video");
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchVideo();
    }, [videoId, location.state, reset]);

    const handleThumbnailChange = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            setThumbnailPreview(URL.createObjectURL(file));
        }
    };

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();

            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("isPublic", data.isPublic);

            if (data.thumbnail?.[0]) {
                formData.append("thumbnail", data.thumbnail[0]);
            }

            await updateVideo(videoId, formData);

            toast.success("Video updated successfully!");
            navigate("/profile");

        } catch (error) {
            console.log("Error updating video:", error);
            toast.error(
                error.response?.data?.message || "Failed to update video"
            );
        }
    };

    if (loading) return <p className="text-center py-10">Loading video...</p>;

    if (!video) return <p className="text-center py-10">Video not found.</p>;

    return (
        <div className="max-w-3xl mx-auto p-4 sm:p-6">
            <h1 className="text-2xl font-bold mb-6">Edit Video</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                {/* Thumbnail */}
                <div>
                    <label className="block font-medium mb-2">
                        Thumbnail
                    </label>

                    {thumbnailPreview && (
                        <img
                            src={thumbnailPreview}
                            alt="Video thumbnail"
                            className="w-full max-w-md aspect-video object-cover rounded-xl mb-3"
                        />
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        {...register("thumbnail", {
                            onChange: handleThumbnailChange
                        })}
                        className="block w-full text-sm"
                    />
                </div>

                {/* Title */}
                <div>
                    <label className="block font-medium mb-2">
                        Video Title
                    </label>

                    <input
                        type="text"
                        {...register("title", {
                            required: "Title is required",
                            minLength: {
                                value: 3,
                                message: "Title must be at least 3 characters"
                            }
                        })}
                        className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block font-medium mb-2">
                        Description
                    </label>

                    <textarea
                        rows={5}
                        {...register("description", {
                            required: "Description is required"
                        })}
                        className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black resize-y"
                    />
                </div>

                {/* Visibility */}
                <div>
                    <label className="block font-medium mb-2">
                        Visibility
                    </label>

                    <select
                        {...register("isPublic")}
                        className="w-full border border-gray-300 rounded-lg p-3 bg-white"
                    >
                        <option value="true">Public</option>
                        <option value="false">Private</option>
                    </select>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="px-5 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-5 py-2.5 rounded-lg bg-black text-white hover:bg-gray-800 disabled:opacity-50"
                    >
                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                </div>

            </form>
        </div>
    );
}

export default EditVideo;
