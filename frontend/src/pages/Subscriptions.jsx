
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

import { subscribedChannel } from "../features/subscription/subscriptionService";
import UserInfo from "../components/UserInfo";
import SubscribeButton from "../components/SubscribeButton";

function Subscriptions() {
    const [subscribedChannels, setSubscribedChannels] = useState([]);
    const userId = useSelector((state) => state.auth.user?._id);

    useEffect(() => {
        const fetchSubscribedChannels = async () => {
            if (!userId) return;

            try {
                const response = await subscribedChannel(userId);
                setSubscribedChannels(response.data);
            } catch (error) {
                console.log("Error while fetching subscribed channels", error);
            }
        };

        fetchSubscribedChannels();
    }, [userId]);

    return (
        <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-6">

            {/* Page Header */}
            <div className="mb-6 sm:mb-8">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    All Subscriptions
                </h1>

                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Manage all the channels you have subscribed to.
                </p>

                <div className="border-b border-gray-200 mt-5" />
            </div>

            {/* Subscription List */}
            <div className="flex flex-col gap-3 sm:gap-4">

                {subscribedChannels.length > 0 ? (
                    subscribedChannels.map((channel) => (
                        <div
                            key={channel.channel._id}
                            className="flex items-center justify-between gap-2 sm:gap-4 p-3 sm:px-5 sm:py-4 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition duration-200"
                        >
                            {/* Channel Info */}
                            <div className="flex-1 min-w-0">
                                <UserInfo creator={channel.channel} />
                            </div>

                            {/* Subscribe Button */}
                            <div className="shrink-0">
                                <SubscribeButton
                                    creatorChannelId={channel.channel._id}
                                />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4 text-center border border-gray-200 rounded-xl bg-gray-50">

                        <div className="text-4xl sm:text-5xl mb-4">
                            📺
                        </div>

                        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                            No subscriptions yet
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-2">
                            Explore channels and subscribe to your favorites.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Subscriptions;
