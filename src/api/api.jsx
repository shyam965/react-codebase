import apiUrls from "../config/urls"
import axiosInstance from "./axiosInstance"



export const fetchProduct = async () => {
    const data = await axiosInstance.get(apiUrls.dashboard);

    return data
}
export const fetchCampaign = async () => {
    const data = await axiosInstance.get(apiUrls.campaign);
    return data
}

export const signup = async (data) => {
    const response = await axiosInstance.post(apiUrls.signup, data);

    return response.data;
};
export const authlogin = async (data) => {
    const response = await axiosInstance.post(apiUrls.login, data);

    return response.data;
};