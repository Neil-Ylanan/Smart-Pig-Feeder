import {useState} from "react";
import {useNavigate} from "react-router-dom";

export default function Login(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleSubmit(event){
        event.preventDefault();
        navigate("/dashboard");

    }

    return(
        <main>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}> 
            <p>
                <label>
                    Username{""}
                    <input value={username} onChange={(event) => setUsername(event.target.value)} required/>

                </label>
            </p>
            <p>
                <label>
                    <input value={password} onChange={(event) => setPassword(event.target.value)} required/>
                </label>
            </p>
            <button type="submit">Log In</button>
            </form>
        </main>
    )
    
}
