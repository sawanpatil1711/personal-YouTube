import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";

function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            toast.error("Please login first");
        }
    }, [loading, isAuthenticated]);

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;