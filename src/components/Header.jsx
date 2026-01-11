import { ConnectButton } from "@rainbow-me/rainbowkit";
import styles from '../styles/Home.module.css';

// Header component
const Header = () => {
    return (
        <div className={styles.header}>
            <div>Dapp Frontend</div>
            <ConnectButton />
        </div>
    )
}

export default Header;
