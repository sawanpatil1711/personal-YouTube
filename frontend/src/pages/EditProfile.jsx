
import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useSelector } from 'react-redux'
import {
  updateUserDetails,
  updateUserAvatar,
  updateUserCoverImage
} from '../features/auth/authService'
import { useNavigate } from 'react-router-dom'

function EditProfile() {

  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const [avatarPreview, setAvatarPreview] = useState('')
  const [coverPreview, setCoverPreview] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { dirtyFields, isSubmitting }
  } = useForm({
    defaultValues: {
      username: '',
      fullname: '',
      email: '',
      avatar: null,
      coverImage: null
    }
  })

  // Watch selected files
  const avatarFile = useWatch({
    control,
    name: 'avatar'
  })

  const coverFile = useWatch({
    control,
    name: 'coverImage'
  })

  // Populate form with existing user details
  useEffect(() => {
    if (user) {
      reset({
        username: user.username || '',
        fullname: user.fullname || '',
        email: user.email || '',
        avatar: null,
        coverImage: null
      })

      setAvatarPreview(user.avatar || '')
      setCoverPreview(user.coverImage || '')
    }
  }, [user, reset])

  // Avatar preview
  useEffect(() => {
    if (avatarFile?.[0]) {
      const objectUrl = URL.createObjectURL(avatarFile[0])
      setAvatarPreview(objectUrl)

      return () => URL.revokeObjectURL(objectUrl)
    }

    setAvatarPreview(user?.avatar || '')
  }, [avatarFile, user?.avatar])

  // Cover image preview
  useEffect(() => {
    if (coverFile?.[0]) {
      const objectUrl = URL.createObjectURL(coverFile[0])
      setCoverPreview(objectUrl)

      return () => URL.revokeObjectURL(objectUrl)
    }

    setCoverPreview(user?.coverImage || '')
  }, [coverFile, user?.coverImage])


  const onSubmit = async (data) => {

    try {

      // 1. Update only modified text fields
      const updatedFields = {}

      const allowedFields = [
        'username',
        'fullname',
        'email'
      ]

      allowedFields.forEach((field) => {
        if (dirtyFields[field]) {
          updatedFields[field] = data[field]
        }
      })

      if (Object.keys(updatedFields).length > 0) {
        await updateUserDetails(updatedFields)
      }


      // 2. Update avatar only if a new image is selected
      if (data.avatar?.[0]) {

        const avatarData = new FormData()

        avatarData.append('avatar', data.avatar[0])

        await updateUserAvatar(avatarData)
      }


      // 3. Update cover only if a new image is selected
      if (data.coverImage?.[0]) {

        const coverImageData = new FormData()

        coverImageData.append(
          'coverImage',
          data.coverImage[0]
        )

        await updateUserCoverImage(coverImageData)
      }

      navigate('/profile')

    } catch (error) {

      console.error(
        error.response?.data?.message || error
      )

    }
  }


  return (
    <div className="min-h-screen bg-gray-50 p-4 flex justify-center items-center">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-2xl bg-white rounded-2xl shadow p-6 flex flex-col gap-5"
      >

        <h1 className="text-2xl font-bold">
          Edit Profile
        </h1>

        {/* Cover Image Preview */}
        <div className="flex flex-col gap-2">

          <label className="font-semibold">
            Cover Image
          </label>

          <div className="w-full h-48 bg-gray-200 rounded-xl overflow-hidden">
            {coverPreview && (
              <img
                src={coverPreview}
                alt="Cover preview"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            {...register('coverImage')}
          />

        </div>


        {/* Avatar Preview */}
        <div className="flex flex-col gap-2">

          <label className="font-semibold">
            Profile Image
          </label>

          <div className="w-28 h-28 rounded-full overflow-hidden bg-gray-200">
            {avatarPreview && (
              <img
                src={avatarPreview}
                alt="Avatar preview"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            {...register('avatar')}
          />

        </div>


        {/* Full Name */}
        <div>
          <label>Full Name</label>

          <input
            type="text"
            {...register('fullname')}
            className="w-full border p-3 rounded-lg"
          />
        </div>


        {/* Username */}
        <div>
          <label>Username</label>

          <input
            type="text"
            {...register('username')}
            className="w-full border p-3 rounded-lg"
          />
        </div>


        {/* Email */}
        <div>
          <label>Email</label>

          <input
            type="email"
            {...register('email')}
            className="w-full border p-3 rounded-lg"
          />
        </div>


        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-black text-white p-3 rounded-lg disabled:opacity-50"
        >
          {isSubmitting ? 'Updating...' : 'Save Changes'}
        </button>

      </form>

    </div>
  )
}

export default EditProfile
