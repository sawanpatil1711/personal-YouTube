// import { useForm } from "react-hook-form";
// import { registerUser } from "../features/auth/authService.js";
// import { useNavigate } from "react-router-dom";
// import { loginUser } from "../features/auth/authService.js";
// import { login } from "../features/auth/authSlice.js";
// import { useDispatch } from "react-redux";

// function Register() {
//     const { register, handleSubmit } = useForm()

//     const navigate = useNavigate()
//     const dispatch = useDispatch()

//     const onSubmit = async (data) => {
//         try {

//             // console.log("form data", data)
//             const formData = new FormData()

//             formData.append("fullname", data.fullname)
//             formData.append("username", data.username)
//             formData.append("email", data.email)
//             formData.append("password", data.password)
//             formData.append("avatar", data.avatar[0])
//             if(data.coverImage?.[0]){
//                 formData.append("coverImage", data.coverImage[0])
//             }

//             await registerUser(formData)

//             //console.log("user registered successfully", response)

//             const loginResponse = await loginUser({
//                 email: data.email,
//                 password: data.password
//             });
            
//             dispatch(login(loginResponse.data.user))
        
//             navigate("/")
        
//         } catch (error) {
//             console.error("Error registering user:", error.response?.data?.message || error)
//             alert(error.response?.data?.message || "Something went wrong")
//         }
//     }

//     return (
//         <div className="min-h-screen flex items-center justify-center">
//             <form
//                 onSubmit={handleSubmit(onSubmit)}
//                 className="flex flex-col gap-4 w-96"
//             >
//                 <h1 className="text-3xl font-bold">
//                     Register
//                 </h1>

//                 <input
//                     type="text"
//                     placeholder="Full Name"
//                     {...register("fullname")}
//                     className="border p-2"
//                 />

//                 <input
//                     type="text"
//                     placeholder="Username"
//                     {...register("username")}
//                     className="border p-2"
//                 />

//                 <input
//                     type="email"
//                     placeholder="Email"
//                     {...register("email")}
//                     className="border p-2"
//                 />

//                 <input
//                     type="password"
//                     placeholder="Password"
//                     {...register("password")}
//                     className="border p-2"
//                 />

//                 <label htmlFor="avatar">
//                     Avatar
//                 </label>

//                 <input
//                     id="avatar"
//                     type="file"
//                     accept="image/*"
//                     {...register("avatar")}
//                 />

//                 <label htmlFor="coverImage">
//                     Cover Image
//                 </label>

//                 <input
//                     id="coverImage"
//                     type="file"
//                     accept="image/*"
//                     {...register("coverImage")}
//                 />

//                 <button
//                     type="submit"
//                     className="bg-black text-white p-2"
//                 >
//                     Register
//                 </button>
//             </form>
//         </div>
//     )
// }

// export default Register;



import { useState } from "react";
import { useForm } from "react-hook-form";
import { registerUser, loginUser } from "../features/auth/authService.js";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../features/auth/authSlice.js";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

function Register() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("fullname", data.fullname.trim());
            formData.append("username", data.username.trim());
            formData.append("email", data.email.trim());
            formData.append("password", data.password);
            formData.append("avatar", data.avatar[0]);

            if (data.coverImage?.[0]) {
                formData.append("coverImage", data.coverImage[0]);
            }

            await registerUser(formData);

            const loginResponse = await loginUser({
                email: data.email.trim(),
                password: data.password,
            });

            dispatch(login(loginResponse.data.user));

            toast.success("Account created successfully!");

            navigate("/");
        } catch (error) {
            console.error("Registration error:", error);

            toast.error(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">

                {/* Heading */}
                <div className="text-center mb-7">
                    <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-red-600 text-white">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-7 h-7"
                        >
                            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                        </svg>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        Create Account
                    </h1>

                    <p className="text-sm text-gray-500 mt-2">
                        Join us and start watching your favorite videos.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-4"
                >
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            autoComplete="name"
                            className={`w-full px-4 py-3 rounded-lg border outline-none transition focus:ring-2 focus:ring-red-100 focus:border-red-500 ${
                                errors.fullname ? "border-red-500" : "border-gray-300"
                            }`}
                            {...register("fullname", {
                                required: "Full name is required",
                                minLength: {
                                    value: 2,
                                    message: "Name must be at least 2 characters",
                                },
                            })}
                        />

                        {errors.fullname && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.fullname.message}
                            </p>
                        )}
                    </div>

                    {/* Username */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Username
                        </label>

                        <input
                            type="text"
                            placeholder="Choose a username"
                            autoComplete="username"
                            className={`w-full px-4 py-3 rounded-lg border outline-none transition focus:ring-2 focus:ring-red-100 focus:border-red-500 ${
                                errors.username ? "border-red-500" : "border-gray-300"
                            }`}
                            {...register("username", {
                                required: "Username is required",
                                minLength: {
                                    value: 3,
                                    message: "Username must be at least 3 characters",
                                },
                            })}
                        />

                        {errors.username && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.username.message}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            className={`w-full px-4 py-3 rounded-lg border outline-none transition focus:ring-2 focus:ring-red-100 focus:border-red-500 ${
                                errors.email ? "border-red-500" : "border-gray-300"
                            }`}
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address",
                                },
                            })}
                        />

                        {errors.email && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Create a password"
                            autoComplete="new-password"
                            className={`w-full px-4 py-3 rounded-lg border outline-none transition focus:ring-2 focus:ring-red-100 focus:border-red-500 ${
                                errors.password ? "border-red-500" : "border-gray-300"
                            }`}
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must be at least 8 characters",
                                },
                            })}
                        />

                        {errors.password && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Avatar */}
                    <div>
                        <label
                            htmlFor="avatar"
                            className="block text-sm font-medium text-gray-700 mb-1.5"
                        >
                            Profile Picture <span className="text-red-500">*</span>
                        </label>

                        <input
                            id="avatar"
                            type="file"
                            accept="image/*"
                            className="w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer file:mr-3 file:px-4 file:py-3 file:border-0 file:bg-gray-100 file:text-gray-700 file:font-medium hover:file:bg-gray-200"
                            {...register("avatar", {
                                required: "Profile picture is required",
                                validate: {
                                    image: (files) =>
                                        files?.[0]?.type.startsWith("image/") ||
                                        "Please select a valid image",
                                },
                            })}
                        />

                        {errors.avatar && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.avatar.message}
                            </p>
                        )}
                    </div>

                    {/* Cover Image */}
                    <div>
                        <label
                            htmlFor="coverImage"
                            className="block text-sm font-medium text-gray-700 mb-1.5"
                        >
                            Cover Image <span className="text-gray-400">(Optional)</span>
                        </label>

                        <input
                            id="coverImage"
                            type="file"
                            accept="image/*"
                            className="w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer file:mr-3 file:px-4 file:py-3 file:border-0 file:bg-gray-100 file:text-gray-700 file:font-medium hover:file:bg-gray-200"
                            {...register("coverImage", {
                                validate: {
                                    image: (files) =>
                                        !files?.[0] ||
                                        files[0].type.startsWith("image/") ||
                                        "Please select a valid image",
                                },
                            })}
                        />

                        {errors.coverImage && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.coverImage.message}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-2 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                {/* Login Link */}
                <p className="text-center text-sm text-gray-600 mt-6">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-red-600 hover:text-red-700 hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
