import { Link } from "react-router-dom";

export default function Dashboard(){
    return(
        <main>
            <h1>Dashboard</h1>
            <p>Feeder status: Not connected</p>
            <Link to="/login"> Log out</Link>
        </main>
    );
}