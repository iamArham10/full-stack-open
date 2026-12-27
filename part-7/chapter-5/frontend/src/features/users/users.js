import api from "../../utils/api.js";
const baseUrl = "/users";

const getAllUsers = async () => {
    const response = await api.get(baseUrl);
    return response.data;
};

const getUserDetail = async (id) => {
    const response = await api.get(`${baseUrl}/${id}`);
    return response.data;
};

export { getUserDetail, getAllUsers };
