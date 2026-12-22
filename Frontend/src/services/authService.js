import api from "./api";

// Register a new user
export const registerUser = async (userData) => {
    const response = await api.post("/users", userData);

    return response.data;
};

// Login an existing user
export const loginUser = async (loginData) => {
    const response = await api.post("/users/login", loginData);

    return response.data;
};