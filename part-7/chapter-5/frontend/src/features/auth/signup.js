import api from "../../utils/api";
const baseUrl = "/users";

const signUp = async (userData) => {
    const response = await api.post(baseUrl, userData);
    return response.data;
};

export default { signUp };
