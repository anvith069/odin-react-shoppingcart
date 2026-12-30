import { Link } from "react-router";
import styles from "./NavBar.module.css"
import {House, ScrollText, ShoppingCart} from "lucide-react"

export default function NavBar(props){
    return (
        <nav className={styles.navBar}>
            <div>
                <Link to="/">Home</Link>
                <House/>
            </div>
            <div>
            <div>
                <Link to="shop">Shop</Link>
                <ScrollText/>
            </div>
            <div className={styles.divider}></div>
            <div>
                <Link to="cart">Cart</Link>
                <ShoppingCart/>
                <div data-testid="navBarItemCount" >{props.itemsInCart}</div>
            </div>
            </div>
        </nav>
    )
}