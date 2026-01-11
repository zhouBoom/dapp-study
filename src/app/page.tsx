import Header from '../components/Header';
import Info from '../components/Info';
import Switch from '../components/Switch'
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div>
      <Header />
      <Info />
      <Switch />
      <footer className={styles.footer}>
        <a href="https://rainbow.me" rel="noopener noreferrer" target="_blank">
          Made with ❤️ by your frens at 🌈
        </a>
      </footer>
    </div>
  );
}
