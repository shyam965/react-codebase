// import { useQuery } from "@tanstack/react-query";
// import { fetchProduct } from "./api";


// export const useUserData = () => {
//     return useQuery({
//         queryKey: ["products"],
//         queryFn: fetchProduct,
//     });
// };



import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authlogin, fetchCampaign, fetchProduct, signup } from "../api/api";
import { useDispatch } from "react-redux";
import { setError, setLoading, setProductDetails } from "../slices/productSlice";
import { logout, setAuthData, setAuthError, setAuthLoading } from "../slices/authSlice";
import { setCampaigns } from "../slices/campaignSlice";



export const useProducts = () => {
    const dispatch = useDispatch();

    return useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            dispatch(setLoading(true));
            try {
                const response = await fetchProduct();


                dispatch(setProductDetails(response.data));
                dispatch(setError(null));

                return response.data;
            } catch (err) {
                dispatch(setError(err.message || "Something went wrong"));
                throw err;
            } finally {
                dispatch(setLoading(false));
            }
        },
    });
};

export const useCamapigns = () => {
    const dispatch = useDispatch();

    return useQuery({
        queryKey: ["campaign"],
        queryFn: async () => {
            dispatch(setLoading(true));
            try {
                const response = await fetchCampaign();
                


                dispatch(setCampaigns(response.data));
                dispatch(setError(null));

                return response.data;
            } catch (err) {
                dispatch(setError(err.message || "Something went wrong"));
                throw err;
            } finally {
                dispatch(setLoading(false));
            }
        },
    });
};



export const useSignup = () => {
    return useMutation({
        mutationFn: signup,
    });
};



export const useLogin = (onSuccess) => {
    const dispatch = useDispatch();

    return useMutation({
        mutationFn: authlogin,
        onMutate: () => {
            dispatch(setAuthLoading(true));
            dispatch(setAuthError(null));
        },
        onSuccess: (res) => {
            dispatch(setAuthLoading(false));

            const token = res.data.access_token;
            const user = res.data.user;

            dispatch(setAuthData({ token, user }));

            localStorage.setItem("authToken", token);
            localStorage.setItem("authUser", JSON.stringify(user));

            if (onSuccess) onSuccess();
        },
        onError: (error) => {
            dispatch(setAuthLoading(false));
            dispatch(setAuthError(error.response?.data?.message || "Login failed"));
        },
    });
};



export const useLogout = (onSuccess) => {
    const dispatch = useDispatch();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {

            return Promise.resolve();
        },
        onSuccess: () => {

            dispatch(logout());


            queryClient.clear();


            if (onSuccess) onSuccess();
        },
        onError: (error) => {
            console.error("Logout error:", error);

            dispatch(logout());
            queryClient.clear();

            if (onSuccess) onSuccess();
        },
    });
};