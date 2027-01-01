# Personal YouTube Clone — Backend

A REST API backend for a YouTube-inspired video-sharing application. It provides user authentication, video upload and management, comments, likes, playlists, subscriptions, channel profiles, tweets, and watch history.

> **Scope:** This README documents the backend source provided in `src.zip`. The uploaded archive contains the `src/` directory only, so package scripts, exact dependency versions, and any root-level configuration are not documented here.

## Contents

- [Overview](#overview)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Request lifecycle](#request-lifecycle)
- [Database design](#database-design)
- [Authentication and authorization](#authentication-and-authorization)
- [Media upload flow](#media-upload-flow)
- [API reference](#api-reference)
- [Environment variables](#environment-variables)
- [Run locally](#run-locally)
- [Response and error format](#response-and-error-format)
- [Important implementation notes](#important-implementation-notes)

## Overview

The backend follows a layered Express architecture:

1. **Routes** define HTTP methods, URL paths, and middleware.
2. **Middleware** handles authentication, multipart file parsing, and centralized error responses.
3. **Controllers** implement application/business logic.
4. **Models** define MongoDB collections and document relationships using Mongoose.
5. **Utilities** provide reusable response/error classes, async error forwarding, and Cloudinary operations.
6. **Database** connects the application to MongoDB.

The API is mounted under `/api/v1`.

## Technology stack

| Technology | Responsibility |
|---|---|
| Node.js | JavaScript runtime |
| Express | HTTP server and REST API routing |
| MongoDB | Persistent database |
| Mongoose | Schemas, models, queries, and aggregation |
| JSON Web Token (JWT) | Access and refresh token generation/verification |
| bcrypt | Password hashing and comparison |
| Multer | Multipart file upload handling |
| Cloudinary | Remote storage for videos and images |
| cookie-parser | Reading cookies from incoming requests |
| cors | Cross-origin requests with credentials |
| mongoose-aggregate-paginate-v2 | Aggregation pagination plugin attached to selected schemas |

## Architecture

```text
                         Frontend (React)
                                |
                                | HTTP / JSON / FormData
                                v
                     Express application (app.js)
                                |
                  CORS, body parser, cookie parser
                                |
                                v
                         API route modules
        ________________________|________________________
       |          |          |          |                |
      Users     Videos    Comments     Likes       Playlists / Tweets /
                                                    Subscriptions
       |          |          |          |                |
       +----------+----------+----------+----------------+
                                |
                         Route middleware
                    verifyJWT / Multer upload
                                |
                                v
                            Controllers
                    validation + business logic
                                |
                    _______________________
                   |                       |
                   v                       v
             Mongoose models          Cloudinary utility
                   |                       |
                   v                       v
               MongoDB              Video / image assets
                   |
                   v
             API response
```

### Main application setup

`src/app.js`:

- Enables CORS for the origin in `CLIENT_URL` and allows credentials.
- Parses JSON request bodies (16 KB limit).
- Parses URL-encoded request bodies (16 KB limit).
- Serves the `public` directory as static content.
- Enables cookie parsing.
- Mounts the seven route modules.
- Registers the centralized error handler after the routes.

`src/index.js` loads environment variables, connects to MongoDB, and starts the Express server after the database connection succeeds. The port is `process.env.PORT` or `8000` as a fallback.

## Project structure

```text
src/
├── app.js
├── index.js
├── constants.js
│
├── db/
│   └── index.js
│
├── models/
│   ├── user.model.js
│   ├── video.model.js
│   ├── comment.model.js
│   ├── like.model.js
│   ├── playlist.model.js
│   ├── subscription.model.js
│   └── tweet.model.js
│
├── controllers/
│   ├── user.controller.js
│   ├── video.controller.js
│   ├── comment.controller.js
│   ├── like.controller.js
│   ├── playlist.controller.js
│   ├── subscription.controller.js
│   └── tweet.controller.js
│
├── routes/
│   ├── user.router.js
│   ├── video.router.js
│   ├── comment.router.js
│   ├── like.router.js
│   ├── playlist.router.js
│   ├── subscription.router.js
│   └── tweet.router.js
│
├── middileware/
│   ├── auth.middileware.js
│   ├── error.middleware.js
│   └── multer.middileware.js
│
└── utils/
    ├── apiError.js
    ├── apiResponse.js
    ├── asyncHandler.js
    └── cloudinary.js
```

> The source folder is named `middileware` (with this spelling); imports in the project use that exact directory name.

### Responsibilities by layer

- **Routes:** map endpoint paths to controller functions and apply required middleware.
- **Controllers:** validate request data, access models, enforce resource ownership where implemented, call Cloudinary utilities, and return API responses.
- **Models:** describe document fields, references, timestamps, and schema methods.
- **Middleware:** authenticate protected requests, parse uploaded files, and format errors.
- **Utilities:** keep common API response/error handling and media operations reusable.

## Request lifecycle

A typical protected API request works as follows:

1. The frontend sends an HTTP request to an API route. It may include JSON, `FormData`, or authentication cookies.
2. Express-level middleware handles CORS, request-body parsing, and cookies.
3. The router matches the endpoint and runs any route-level middleware.
4. For protected routes, `verifyJWT` reads the access token from the `accessToken` cookie or an `Authorization: Bearer <token>` header.
5. The middleware verifies the token with `ACCESS_TOKEN_SECRET`, loads the corresponding user, excludes `password` and `refreshToken`, and attaches the user to `req.user`.
6. The controller validates input and performs database or Cloudinary operations.
7. The controller returns an `ApiResponse`.
8. Errors thrown by async controllers are forwarded by `asyncHandler` to the central error middleware.

Public routes skip `verifyJWT` where the route definitions do not include it.

## Database design

All models use Mongoose and timestamps unless otherwise noted. References use MongoDB ObjectIds.

### User

Collection/model: `User`

| Field | Description |
|---|---|
| `username` | Required, lowercase, unique, trimmed, indexed |
| `email` | Required, lowercase, unique, trimmed |
| `fullname` | Required, trimmed, indexed |
| `avatar` / `avatarPublicId` | Cloudinary avatar URL and public ID |
| `coverImage` / `coverImagePublicId` | Optional cover image URL and public ID |
| `watchHistory` | Array of references to `Video` |
| `password` | bcrypt hash, not plain-text password |
| `refreshToken` | Stored refresh token used by refresh-token validation |

Schema methods:

- `isPasswordCorrect(password)` compares a supplied password with the stored bcrypt hash.
- `generateAccessToken()` signs a JWT containing `_id`, `username`, and `email`.
- `generateRefreshToken()` signs a JWT containing `_id`.

A pre-save hook hashes the password with bcrypt cost factor `10` when the password field is modified.

### Video

Collection/model: `Video`

| Field | Description |
|---|---|
| `videoFile` / `videoPublicId` | Cloudinary video URL and public ID |
| `thumbnail` / `thumbnailPublicId` | Cloudinary thumbnail URL and public ID |
| `title` | Required video title |
| `description` | Required description |
| `duration` | Video duration returned by Cloudinary |
| `views` | View counter; defaults to `0` |
| `isPublic` | Visibility flag; defaults to `true` |
| `creator` | Reference to the owning `User` |

### Comment

Collection/model: `Comment`

- `content`: comment text.
- `video`: reference to the related `Video`.
- `owner`: reference to the commenting `User`.

The schema uses `mongoose-aggregate-paginate-v2`.

### Like

Collection/model: `Like`

A like document can reference one of the supported target types:

- `video`
- `comment`
- `tweet`

`likedBy` references the user who performed the like. The controller toggles a like: if a matching like exists, it is deleted; otherwise, a new like is created.

### Playlist

Collection/model: `Playlist`

- `name`: playlist name.
- `description`: optional description.
- `videos`: array of `Video` references.
- `owner`: reference to the playlist owner.

Adding a video uses MongoDB `$addToSet` to avoid adding the same video reference more than once. Removing a video uses `$pull`.

### Subscription

Collection/model: `Subscription`

- `subscriber`: user who subscribes.
- `channel`: user/channel being subscribed to.

A subscription is represented as a separate document connecting two `User` records.

### Tweet

Collection/model: `Tweet`

- `content`: tweet text.
- `owner`: reference to the author (`User`).

The schema uses `mongoose-aggregate-paginate-v2`.

### Relationship overview

```text
User 1 ─────── * Video              (Video.creator)
User 1 ─────── * Comment            (Comment.owner)
Video 1 ────── * Comment            (Comment.video)
User 1 ─────── * Like               (Like.likedBy)
Video/Comment/Tweet 1 ── * Like     (Like target reference)
User 1 ─────── * Playlist           (Playlist.owner)
Playlist * ──── * Video             (Playlist.videos)
User 1 ─────── * Tweet              (Tweet.owner)
User ────────── Subscription ─────── User
                 subscriber          channel
User 1 ─────── * Video               (watchHistory references)
```

## Authentication and authorization

### Registration and password storage

1. The registration endpoint accepts multipart form data, including `avatar` and optional `coverImage`.
2. Multer stores uploaded files temporarily in `public/temp`.
3. The controller uploads media to Cloudinary and stores the returned secure URLs and public IDs in MongoDB.
4. When the user document is saved, the Mongoose pre-save hook hashes the password with bcrypt.
5. The user password is not intended to be returned in API responses.

### Login

1. The user submits a username or email and password.
2. The controller finds the user by username or email.
3. `isPasswordCorrect()` compares the submitted password with the bcrypt hash.
4. The backend generates an access token and refresh token.
5. The refresh token is stored on the user document.
6. The backend sets `accessToken` and `refreshToken` cookies with `httpOnly`, `secure`, and `sameSite: "none"` options in the login controller.
7. The response returns the user without password or refresh token.

### Protected route verification

`verifyJWT`:

- Reads `req.cookies.accessToken` first, then checks the Bearer token header.
- Verifies the JWT using `ACCESS_TOKEN_SECRET`.
- Finds the user by the decoded `_id`.
- Selects the user without `password` and `refreshToken`.
- Assigns the user to `req.user`.
- Rejects missing or invalid/expired tokens with HTTP 401.

### Refresh token

The refresh endpoint reads the refresh token from the cookie or request body, verifies it using `REFRESH_TOKEN_SECRET`, checks that it matches the token stored on the user document, and generates a new access token and refresh token.

### Logout

The logout endpoint requires authentication. It clears the stored refresh token and clears the access and refresh cookies.

### Resource ownership

Several controllers check that the authenticated user owns the resource before allowing updates or deletion. Examples include video update/delete, comment update/delete, tweet update/delete, and playlist update/delete. The owner identity is compared with `req.user._id`.

## Media upload flow

Multer and Cloudinary are used together:

```text
Frontend FormData
      |
      v
Multer disk storage
(public/temp with timestamp-prefixed filename)
      |
      v
Controller reads req.file / req.files
      |
      v
uploadOnCloudinary(localFilePath)
      |
      +---- Cloudinary returns secure_url, public_id, duration (for video)
      |
      v
Save URL and public ID in MongoDB
      |
      v
Delete local temporary file
```

### Multer configuration

`src/middileware/multer.middileware.js` uses disk storage:

- Destination: `./public/temp`
- Filename: timestamp + original filename
- Exported middleware: `upload`

Upload fields used by routes:

- Registration: `avatar`, `coverImage`
- Avatar update: `avatar`
- Cover image update: `coverImage`
- Video upload: `videoFile`, `thumbnail`
- Video update: `thumbnail`

### Cloudinary utility

`uploadOnCloudinary()`:

- Returns `null` if no local path is supplied.
- Uploads with `resource_type: "auto"`.
- Deletes the local temporary file after upload succeeds or fails.
- Returns the Cloudinary response on success and `null` on failure.

`deleteFromCloudinary(publicId, resourceType)` deletes an asset by public ID. The default resource type is `image`; video deletion passes `video`.

The database stores both the asset URL and public ID. The URL is used to display/play the asset; the public ID is used to delete or replace it.

## API reference

Base URL:

```text
/api/v1
```

The tables below list the routes declared in the supplied router files. `Auth` means the route applies `verifyJWT`.

### Users — `/api/v1/users`

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| POST | `/register` | No | Register user; multipart `avatar`, optional `coverImage` |
| POST | `/login` | No | Login using username/email and password |
| POST | `/logout` | Yes | Logout and clear authentication cookies |
| POST | `/refresh` | No | Refresh access and refresh tokens |
| POST | `/change-password` | Yes | Change password |
| GET | `/me` | Yes | Get current authenticated user |
| PATCH | `/update` | Yes | Update user details |
| PATCH | `/update/avatar` | Yes | Upload/update avatar |
| PATCH | `/update/cover-image` | Yes | Upload/update cover image |
| DELETE | `/deleteUser` | Yes | Delete current user |
| GET | `/c/:channelId` | No | Get channel profile |
| GET | `/watch-history` | Yes | Get authenticated user's watch history |
| PATCH | `/watch-history/:videoId` | Yes | Add video to watch history |

### Videos — `/api/v1/videos`

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| POST | `/uploadVideo` | Yes | Upload video and thumbnail |
| GET | `/` | No | List/search/filter/sort public videos |
| PATCH | `/:videoId/views` | No | Increment video views |
| GET | `/:videoId` | No | Get video details |
| PATCH | `/:videoId` | Yes | Update video details and optional thumbnail |
| DELETE | `/:videoId` | Yes | Delete video and Cloudinary assets |

Video listing supports these query parameters in the controller:

- `page` (default `1`)
- `limit` (default `10`)
- `query` (searches video titles and channel usernames)
- `sortBy` (default `createdAt`)
- `sortType` (`asc` or `desc`; default `desc`)
- `userId` (filter by creator ID)
- `username` (filter by channel username)

Video upload expects multipart fields `videoFile` and `thumbnail`, plus `title`, `description`, and optional `isPublic`. The controller interprets the string `"false"` as private; other values default to public.

### Comments — `/api/v1/comments`

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| GET | `/:videoId` | No | Get comments for a video |
| POST | `/:videoId` | Yes | Add a comment |
| PATCH | `/:commentId` | Yes | Update own comment |
| DELETE | `/:commentId` | Yes | Delete own comment |

Comment listing supports `page` (default `1`) and `limit` (default `10`). The add-comment controller reads `userComment`; update-comment reads `newComment`.

### Likes — `/api/v1/likes`

All routes in this router use `verifyJWT`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/v/:videoId` | Toggle video like |
| GET | `/v/:videoId/status` | Get video like count and current user's like state |
| POST | `/c/:commentId` | Toggle comment like |
| GET | `/c/:commentId/status` | Get comment like count and current user's like state |
| POST | `/t/:tweetId` | Toggle tweet like |
| GET | `/t/:tweetId/status` | Get tweet like count and current user's like state |
| GET | `/videos` | Get videos liked by current user; supports `page` and `limit` |

### Playlists — `/api/v1/playlists`

All routes in this router use `verifyJWT`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/createPlaylist` | Create playlist |
| GET | `/` | Get current user's playlists |
| GET | `/:playlistId` | Get playlist with video data |
| PATCH | `/add/:videoId/:playlistId` | Add video to playlist |
| PATCH | `/remove/:videoId/:playlistId` | Remove video from playlist |
| PATCH | `/:playlistId` | Rename/update playlist |
| DELETE | `/:playlistId` | Delete playlist |

Create and update playlist read `name` from the request body.

### Subscriptions — `/api/v1/subscriptions`

All routes in this router use `verifyJWT`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/c/:channelId` | Get subscribers of a channel |
| POST | `/c/:channelId` | Toggle subscribe/unsubscribe |
| GET | `/u/:subscriberId` | Get channels a user has subscribed to |

### Tweets — `/api/v1/tweets`

All routes in this router use `verifyJWT`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Get tweets; supports `page` and `limit` |
| POST | `/` | Create tweet |
| PATCH | `/:tweetId` | Update own tweet |
| DELETE | `/:tweetId` | Delete own tweet |

The create endpoint reads `userTweet`; update reads `newTweet`.

## Environment variables

The source references these environment variables:

| Variable | Purpose |
|---|---|
| `PORT` | HTTP server port; code falls back to `8000` |
| `MONGODB_URL` | MongoDB connection string prefix; code appends `/${DB_NAME}` |
| `CLIENT_URL` | Allowed frontend origin for CORS |
| `ACCESS_TOKEN_SECRET` | Secret used to sign/verify access tokens |
| `ACCESS_TOKEN_EXPIRATION` | Access token lifetime |
| `REFRESH_TOKEN_SECRET` | Secret used to sign/verify refresh tokens |
| `REFRESH_TOKEN_EXPIRATION` | Refresh token lifetime |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

The database name is defined in `src/constants.js` as `youTubeDB`.

Example `.env` shape (replace every placeholder; do not commit real secrets):

```env
PORT=8000
MONGODB_URL=mongodb+srv://<username>:<password>@<cluster-host>
CLIENT_URL=http://localhost:5173

ACCESS_TOKEN_SECRET=<long-random-secret>
ACCESS_TOKEN_EXPIRATION=<token-lifetime>
REFRESH_TOKEN_SECRET=<different-long-random-secret>
REFRESH_TOKEN_EXPIRATION=<token-lifetime>

CLOUDINARY_CLOUD_NAME=<cloud-name>
CLOUDINARY_API_KEY=<api-key>
CLOUDINARY_API_SECRET=<api-secret>
```

Because the connection code appends `/${DB_NAME}`, `MONGODB_URL` should be the connection-string prefix without the database name at the end.

## Run locally

The provided archive does not include `package.json`, so the exact install command and npm scripts cannot be confirmed from the uploaded source. The entry point is `src/index.js`.

1. Install Node.js and MongoDB access (local MongoDB or MongoDB Atlas).
2. Install the dependencies used by the source: `express`, `cors`, `cookie-parser`, `mongoose`, `dotenv`, `jsonwebtoken`, `bcrypt`, `multer`, `cloudinary`, and `mongoose-aggregate-paginate-v2`.
3. Create the `.env` file using the variables above.
4. Ensure `public/temp` exists and is writable by the Node process.
5. Start the entry point using Node (or the project's configured development script).

```bash
node src/index.js
```

## Response and error format

Successful controller responses use the `ApiResponse` class:

```json
{
  "statusCode": 200,
  "success": true,
  "data": {},
  "message": "Request completed successfully"
}
```

The actual `data` and `message` depend on the endpoint.

Errors are formatted by `error.middleware.js`:

```json
{
  "status": 400,
  "success": false,
  "message": "Validation or application error",
  "errors": [],
  "data": null
}
```

`ApiError` carries a status code, message, and optional errors array. `asyncHandler` catches rejected promises from async controllers and passes errors to Express.

## Important implementation notes

These are observations from the supplied source, not assumptions about features outside the archive:

- The `verifyJWT` middleware supports both cookie-based access tokens and Bearer tokens.
- CORS uses one configured `CLIENT_URL` and `credentials: true`; the frontend must send credentials when relying on cookies.
- Login sets cookies with `httpOnly: true`, `secure: true`, and `sameSite: "none"`. Test cookie behavior over HTTPS in deployed environments.
- The refresh controller sets replacement cookies with `httpOnly` and `secure`; its cookie options do not explicitly include `sameSite`.
- The comment GET route is public, but its aggregation uses `req.user?._id` to calculate `isLiked`. Without authentication, the value falls back to `null`.
- The video GET-by-ID route does not apply `isPublic` filtering in the route/controller shown. The list endpoint does filter to public videos.
- The view-increment route is not protected by `verifyJWT`.
- The source does not show a rate limiter, request schema validation library, or automated test suite.
- Some controller methods rely on route middleware for authentication; check the route definition before calling them.
- The `asyncHandler` wrapper is used even though the source comment notes that Express 5 can forward rejected async route-handler promises automatically.
- In the video delete controller, errors caught in its `try/catch` are rethrown as status `500`, including errors originally created with another status code. Review this if preserving `404` and `403` responses is desired.
- The source uses a pre-save password hash hook. Password changes performed through `user.save()` pass through this hook; direct update queries generally do not run `save` middleware.
- The uploaded source does not establish whether all model relationships are cleaned up when a user or video is deleted. For example, deleting a user document does not visibly cascade-delete that user's videos, comments, likes, playlists, tweets, or subscriptions.

---

**Built with:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Multer, and Cloudinary.
