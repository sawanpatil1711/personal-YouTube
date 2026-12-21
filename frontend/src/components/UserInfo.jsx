// import { Link } from "react-router-dom";

// function UserInfo({creator}) {
//   return (
//     <div className="flex items-center gap-3 mt-4">
//       <Link to={`/channel/${creator._id}`}>
//       <img
//         src={creator.avatar}
//         alt={creator.username}
//         className="w-12 h-12 rounded-full"
//       />

//       <div>
//         <h3 className="font-semibold">{creator.username}</h3>
//       </div>
//       </Link>
//     </div>
//   );
// }

// export default UserInfo;



import { Link } from "react-router-dom";

function UserInfo({ creator }) {
    if (!creator) return null;

    return (
        <Link
            to={`/channel/${creator._id}`}
            className="
                group
                flex items-center gap-2.5 sm:gap-3
                min-w-0
                w-fit max-w-full
                rounded-full
                transition-colors duration-200
                hover:bg-gray-100
                p-1 pr-3
            "
        >
            {/* Avatar */}
            <img
                src={creator.avatar}
                alt={creator.username}
                className="
                    w-9 h-9
                    sm:w-10 sm:h-10
                    rounded-full
                    object-cover
                    shrink-0
                    ring-2 ring-transparent
                    group-hover:ring-gray-200
                    transition
                "
            />

            {/* Channel Details */}
            <div className="min-w-0">
                <h3 className="
                    text-xs sm:text-sm
                    font-semibold
                    text-gray-900
                    truncate
                    group-hover:text-blue-600
                    transition-colors
                ">
                    {creator.username}
                </h3>

                {creator.fullname && (
                    <p className="
                        text-[10px] sm:text-xs
                        text-gray-500
                        truncate
                    ">
                        {creator.fullname}
                    </p>
                )}
            </div>
        </Link>
    );
}

export default UserInfo;
