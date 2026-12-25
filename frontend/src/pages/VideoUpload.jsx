// import { useForm } from "react-hook-form"
// import { uploadVideo } from "../features/video/videoService"

// function VideoUpload(){
//     const {register, handleSubmit} = useForm()
    
//     const onSubmit = async (data) => {
//         try {
//             const formData = new FormData()

//             formData.append("videoFile", data.videoFile[0])
//             formData.append("thumbnail", data.thumbnail[0])
//             formData.append("title", data.title)
//             formData.append("description", data.description)
//             if(data.isPublic){
//                 formData.append("isPublic", data.isPublic)
//             }
            
//             const response = await uploadVideo(formData)

//             console.log("Video uploaded successfully:", response.data);

        
//         } catch (error) {
//             console.log(error)
//         }
//     }
//     return(
//         <div>
//             <form onSubmit = {handleSubmit(onSubmit)}>
//                 <h1>Upload Video</h1>

//                 <label htmlFor="videoFile">Video File</label>

//                 <input 
//                 type="file"
//                 id="videoFile"
//                 accept="video/*"
//                 {...register("videoFile", {required: true})}
//                 />

//                 <label htmlFor="thumbnail">Video Thumbnail</label>

//                 <input 
//                 type="file" 
//                 id="thumbnail"
//                 accept="image/*"
//                 {...register("thumbnail", {required: true})}
//                 />

//                 <input 
//                 type="text" 
//                 placeholder="Title"
//                 {...register("title", {required: true})}
//                 />

//                 <textarea
//                 placeholder="description"
//                 {...register("description", {required: true})}
//                 />

//                 <label htmlFor="isPublic">visibility</label>

//                 <select 
//                 name="isPublic" 
//                 id="isPublic" 
//                 {...register("isPublic")}>
//                     <option value="true">Public</option>
//                     <option value="false">Private</option>
//                 </select>

//                 <button
//                     type="submit"
//                 >
//                     Upload Video
//                 </button>
//             </form>
//         </div>
//     )
// }

// export default VideoUpload



import { useForm } from "react-hook-form";
import { uploadVideo } from "../features/video/videoService";
import toast from "react-hot-toast";

function VideoUpload() {

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting }
    } = useForm({
        defaultValues: {
            isPublic: "true"
        }
    });

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();

            formData.append("videoFile", data.videoFile[0]);
            formData.append("thumbnail", data.thumbnail[0]);
            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("isPublic", data.isPublic);

            const response = await uploadVideo(formData);

            // console.log(
            //     "Video uploaded successfully:",
            //     response.data
            // );

            toast.success("Video uploaded successfully!");

            reset();

        } catch (error) {
            console.log(
                error.response?.data?.message || error
            );
            toast.error("Failed to upload video!");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col gap-5"
            >

                {/* Header */}
                <div className="border-b border-gray-200 pb-5">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        Upload Video
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        Share your video with the world.
                    </p>
                </div>

                {/* Video File */}
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="videoFile"
                        className="text-sm font-semibold text-gray-700"
                    >
                        Video File <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="file"
                        id="videoFile"
                        accept="video/*"
                        {...register("videoFile", {
                            required: "Video is required"
                        })}
                        className="w-full text-sm text-gray-600 border border-gray-200 rounded-lg cursor-pointer bg-gray-50 file:mr-4 file:py-3 file:px-4 file:border-0 file:bg-gray-100 file:text-gray-700 file:font-semibold hover:file:bg-gray-200 transition"
                    />

                    {errors.videoFile && (
                        <p className="text-xs text-red-500">
                            {errors.videoFile.message}
                        </p>
                    )}
                </div>

                {/* Thumbnail */}
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="thumbnail"
                        className="text-sm font-semibold text-gray-700"
                    >
                        Video Thumbnail <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="file"
                        id="thumbnail"
                        accept="image/*"
                        {...register("thumbnail", {
                            required: "Thumbnail is required"
                        })}
                        className="w-full text-sm text-gray-600 border border-gray-200 rounded-lg cursor-pointer bg-gray-50 file:mr-4 file:py-3 file:px-4 file:border-0 file:bg-gray-100 file:text-gray-700 file:font-semibold hover:file:bg-gray-200 transition"
                    />

                    {errors.thumbnail && (
                        <p className="text-xs text-red-500">
                            {errors.thumbnail.message}
                        </p>
                    )}
                </div>

                {/* Title */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-700">
                        Video Title <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="text"
                        placeholder="Enter an interesting video title"
                        {...register("title", {
                            required: "Title is required"
                        })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />

                    {errors.title && (
                        <p className="text-xs text-red-500">
                            {errors.title.message}
                        </p>
                    )}
                </div>

                {/* Description */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-700">
                        Description <span className="text-red-500">*</span>
                    </label>

                    <textarea
                        rows={5}
                        placeholder="Tell viewers what your video is about..."
                        {...register("description", {
                            required: "Description is required"
                        })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />

                    {errors.description && (
                        <p className="text-xs text-red-500">
                            {errors.description.message}
                        </p>
                    )}
                </div>

                {/* Visibility */}
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="isPublic"
                        className="text-sm font-semibold text-gray-700"
                    >
                        Video Visibility
                    </label>

                    <select
                        id="isPublic"
                        {...register("isPublic")}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition cursor-pointer"
                    >
                        <option value="true">Public</option>
                        <option value="false">Private</option>
                    </select>

                    <p className="text-xs text-gray-400">
                        Public videos can be viewed by everyone. Private videos are only accessible to you.
                    </p>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                >
                    {isSubmitting ? "Uploading..." : "Upload Video"}
                </button>

            </form>
        </div>
    );
}

export default VideoUpload;
