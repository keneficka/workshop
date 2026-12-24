import { Link } from "react-router-dom";
import Gear from "../icons/Gear";
import styles from "./Navigation.module.css"

export default function Navigation() {
    return (
        <div className={styles.navContainer}>
            <div className={styles.gear}><Gear/></div>
            <div className={styles.menu}>
                <h3>Flagship Projects</h3>
                <Link to="/cosmic-code" className={styles.link}>Cosmic Code</Link>
                <div>The Village Square</div>
                <div>Neon Reach</div>
                <div>The Weaver</div>
                <h3>heading</h3>
                <div>Item</div>
                <div>Item</div>
                <div>Item</div>
                <div>Item</div>
            </div>
        </div>
    )
}