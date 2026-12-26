import { render, screen } from "@testing-library/react";
import BlogForm from "./BlogForm";
import userEvent from "@testing-library/user-event";
import NotificationContext from "../../context/notificationContext";
import { BlogContext } from "../../context/blogContext";
import { MemoryRouter } from "react-router-dom";

const showMessage = vi.fn();
const onAddMock = vi.fn();

const Providers = ({ children }) => {
    return (
        <MemoryRouter>
            <NotificationContext.Provider
                value={{ notificationActions: { showMessage } }}
            >
                <BlogContext.Provider
                    value={{ actions: { addBlog: onAddMock } }}
                >
                    {children}
                </BlogContext.Provider>
            </NotificationContext.Provider>
        </MemoryRouter>
    );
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

    expect(onAddMock.mock.calls).toHaveLength(1);
    expect(onAddMock.mock.calls[0][0]).toEqual({
        title: "johns blog",
        author: "john",
        url: "www.john.com",
    });
});
