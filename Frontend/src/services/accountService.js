import api from "./api";

// Get the logged-in user's account
export const getMyAccount = async () => {
    const response = await api.get("/accounts");

    return response.data;
};