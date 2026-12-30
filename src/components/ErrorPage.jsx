import { Link } from "react-router";

export default function ErrorPage(){
    return (
        <div>
            <div>There seems to be an Error</div>
            <Link to="/">Home</Link>
        </div>
    )
}