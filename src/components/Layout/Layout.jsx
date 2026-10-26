import { Link, Outlet } from "react-router";
import styles from "./Layout.module.css";

const Layout = () => {
	return (
		<>
			<nav className={styles.menu}>
				<Link to="/" className={styles.link}>
					Home
				</Link>
				<Link to="/about" className={styles.link}>
					About
				</Link>
				<Link to="/app" className={styles.link}>App</Link>
			</nav>
			<main>
				<Outlet />
			</main>
			<footer>This is the footer</footer>
		</>
	);
};

export default Layout;
