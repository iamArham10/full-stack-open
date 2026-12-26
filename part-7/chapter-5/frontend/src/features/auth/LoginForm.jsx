import { useState } from "react";
import loginService from "./login";
import { useNotification } from "../../context/notificationContext";
import { useUser } from "../../context/userContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const {
        notificationActions: { showMessage },
    } = useNotification();
    const { login } = useUser();

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const user = await loginService.login({ username, password });
            login(user);
            setUsername("");
            setPassword("");
            navigate("/");
        } catch {
            showMessage("Wrong Credentials", true);
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>
                        username
                        <input
                            type="text"
                            value={username}
                            onChange={({ target }) => setUsername(target.value)}
                        />
                    </label>
                </div>
                <div>
                    <label>
                        password
                        <input
                            type="password"
                            value={password}
                            onChange={({ target }) => setPassword(target.value)}
                        />
                    </label>
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
