import {Link} from "react-router"
import styles from "./HomePage.module.css";
import pagestyles from "./Pages.module.css";

export default function HomePage(){
    return(
        <main className={pagestyles.pageSection}>
            <h1>Looking for something to buy?</h1>
            <div className={styles.homeNavDiv}>
                <div>
                    <Link to="shop">Continue Shopping</Link>
                </div>
                <div>
                    <Link to="cart">Go to Cart</Link>
                </div>
            </div>
        </main>
    )
}