import { useContext, useState } from "react";
import signUpService from "./signup";
import { useNavigate } from "react-router-dom";
import NotificationContext from "../../context/notificationContext";

export default function SignupForm() {
    const [username, setUsername] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const {
        notificationActions: { showMessage },
    } = useContext(NotificationContext);

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            await signUpService.signUp({
                name: name,
                username: username,
                password: password,
            });

            showMessage(
                "Sign up Successfull, you can now login with these credentials",
                false,
            );
            navigate("/login");
        } catch (error) {
            const errorMessage =
                error.response?.data?.error || "There was an error, try again";
            showMessage(errorMessage, true);
            setPassword("");
        }
    };

    return (
        <div>
            <h2>Sign up</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>
                        username{" "}
                        <input
                            type="text"
                            value={username}
                            onChange={({ target }) => setUsername(target.value)}
                        />
                    </label>
                </div>

                <div>
                    <label>
                        name{" "}
                        <input
                            type="text"
                            value={name}
                            onChange={({ target }) => setName(target.value)}
                        />
                    </label>
                </div>

                <div>
                    <label>
                        password{" "}
                        <input
                            type="password"
                            value={password}
                            onChange={({ target }) => setPassword(target.value)}
                        />
                    </label>
                </div>
                <button type="submit">Sign up</button>
            </form>
        </div>
    );
}
