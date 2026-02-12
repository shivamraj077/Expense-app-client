import axios from "axios";
import { useEffect, useState } from "react";
import { serverEndpoint } from "..//config/appConfig";

const PLAN_IDS = {
    // Add more attributes as and when you need it.
    UNLIMITED_MONTHLY: {
        planName: 'Unlimited Monthly',
        price : 5,
        frequency: 'monthly'
    },
    UNLIMITED_YEARLY: {
        planName: 'Unlimited Yearly',
        price : 50,
        frequency: 'yearly'
    }
};

function ManageSubscription() {
    const [userProfile, setUserProfile] = useState(null);
    const [errors, seterrors] = useState({});
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(true);
    
    const getUserProfile = async () => {
        try {
            const response = await axios.get(
                `${serverEndpoint}/user/profile/get-user-info`, {
                withCredentials: true }
            );

            setUserProfile(response.data.user);
        } catch (error) {
            console.log(error);
            seterrors({ message: 'Unable to fetch subscription data' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUserProfile();
    }, []);

    if (loading) {
        <div className="container p-5">
            <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
        </div>
    </div>
}

return (
    <div className="container p-5">
        {errors.message && (
            <div className="alert alert-danger" role="alert">
                {errors.message}
            </div>
        )}
        {message && (
            <div className="alert alert-success" role="alert">
                {message}
            </div>
        )}
        
        {userProfile?.subscription ?.status === undefined && (
            <>
            {Object.keys(PLAN_IDS).map(key => (
                <div className="col-auto border m-2 p-2" key={key}>
                    <h4>{PLAN_IDS[key].planName}</h4>
                    <p> {PLAN_IDS[key].frequency}</p>
                    <button
                        className="btn btn-outline-primary"
                        onClick={() => { }}
                        >
                            Subscribe
                        </button>
                        </div>
            ))}
            </>
        )}
                </div>
            );
        
        }