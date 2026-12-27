import api from "../../utils/api";
const baseUrl = "/login";

const login = async (credentials) => {
    const response = await api.post(baseUrl, credentials);
    return response.data;
};

export default { login };
