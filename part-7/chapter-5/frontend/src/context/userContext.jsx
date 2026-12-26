import { createContext, useContext, useState } from "react";
import { useEffect } from "react";
import blogService from "../features/blogs/blogs.js";
export const UserContext = createContext();
const USER_STORAGE_KEY = "LoggedUser";

export const UserContextProvider = (props) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = window.localStorage.getItem(USER_STORAGE_KEY);
        if (!savedUser) return;

        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        blogService.setToken(parsedUser.token);
    }, []);

    function login(loggedInUser) {
        window.localStorage.setItem(
            USER_STORAGE_KEY,
            JSON.stringify(loggedInUser),
        );
        blogService.setToken(loggedInUser.token);
        setUser(loggedInUser);
    }

    function logout() {
        window.localStorage.removeItem(USER_STORAGE_KEY);
        blogService.setToken(null);
        setUser(null);
    }

    const value = {
        user,
        login,
        logout,
    };

    return (
        <UserContext.Provider value={value}>
            {props.children}
        </UserContext.Provider>
    );
};

export function useUser() {
    const ctx = useContext(UserContext);

    if (ctx === undefined) {
        throw new Error(
            "useUser must be defined inside the <UserContextProvider> tag",
        );
    }

    return ctx;
}
