import  {Link} from "react-router-dom";

export default function Home(){
return(
    <main> 
        <h1>Smart Pig Feeder</h1>
        <p>
            Feed your pigs and set feeding schedules from your phone.
        </p>
        <Link to= "/login"> Log in </Link>
    </main>
);

}