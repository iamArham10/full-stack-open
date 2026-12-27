import api from "../../utils/api";

const baseUrl = "/blogs";

const createBlog = async ({ title, author, url }) => {
    const response = await api.post(baseUrl, { title, author, url });
    return response.data;
};

const getAll = async () => {
    const response = await api.get(baseUrl);
    return response.data;
};

const updateBlog = async (blogUpdates) => {
    const response = await api.put(
        `${baseUrl}/${blogUpdates.blogId}`,
        blogUpdates,
    );

    return response.data;
};

const deleteBlog = async (id) => {
    await api.delete(`${baseUrl}/${id}`);
};

const addComment = async (id, comment) => {
    const response = await api.post(`${baseUrl}/${id}/comments`, { comment });
    return response.data;
};

export default { getAll, createBlog, updateBlog, deleteBlog, addComment };
