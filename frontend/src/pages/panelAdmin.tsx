import "bootstrap/dist/css/bootstrap.min.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Admin() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [allowed, setAllowed] = useState(false);

    useEffect(() => {
        fetch("http://localhost:3001/api/auth/me", { credentials: "include" })
        .then((res) => res.json())
        .then((data) => {
            if (data.user?.role === "admin"){
                setUsername(data.user.username);
                setAllowed(true);
            }else{
                navigate("/login");
            }
        })
        .catch(() => navigate("/login"));
    }, [navigate]);

    async function handleLogout() {
        await fetch("http://localhost:3001/api/auth/logout", {
            method: "POST",
            credentials: "include",
        });
        navigate("/login");
    }

    if (!allowed) return null;

    return(
    <section className="container-fluid vh-100 p-0">
        <p>Jeszcze w procesie</p>
        <button className="btn btn-dark" onClick={handleLogout}>Wyloguj się</button>
    </section>
    );
}