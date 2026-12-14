import { Link, Outlet } from "react-router";
import styles from "./Layout.module.css";

const Layout = () => {
	return (
		<>
			<nav className={styles.menu}>
				<Link to="/" className={styles.menuLink}>
					Home
				</Link>
				<Link to="/about" className={styles.menuLink}>
					About
				</Link>
				<Link to="/app" className={styles.menuLink}>
					App
				</Link>
			</nav>
			<main className={styles.main}>
				<Outlet />
			</main>	
			<footer className={styles.footer}>
				<div>
					<ul>
						<li>Project</li>
						<li>About</li>
						<li>Github Repository</li>
						<li>Documentation</li>
					</ul>
				</div>
				<div>
					<ul>
						<li>Connect</li>
						<li>Email</li>
						<li>Github Profile</li>
						<li>LinkedIn</li>
					</ul>
				</div>
			</footer>
		</>
	);
};

export default Layout;
