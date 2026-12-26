import { render, screen } from "@testing-library/react";
import BlogForm from "./BlogForm";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import blogService from "./blogs.js";

vi.mock("../blogs/blogs.js", () => ({
    default: {
        createBlog: vi.fn(),
    },
}));

const Providers = ({ children }) => {
    return <MemoryRouter>{children}</MemoryRouter>;
};

test("New blog form calls event handler with right details", async () => {
    const newBlog = {
        title: "johns blog",
        author: "john",
        url: "www.john.com",
    };

    const user = userEvent.setup();
    render(<BlogForm />, { wrapper: Providers });

    const titleInput = screen.getByLabelText("title");
    const authorInput = screen.getByLabelText("author");
    const urlInput = screen.getByLabelText("url");
    const submitButton = screen.getByText("add");

    await user.type(titleInput, newBlog.title);
    await user.type(authorInput, newBlog.author);
    await user.type(urlInput, newBlog.url);
    await user.click(submitButton);

    expect(blogService.createBlog.mock.calls).toHaveLength(1);
    expect(blogService.createBlog.mock.calls[0][0]).toEqual({
        title: "johns blog",
        author: "john",
        url: "www.john.com",
    });
});
