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
				<Link to="/app" className={styles.link}>
					App
				</Link>
			</nav>
			<main>
				<Outlet />
			</main>
			<footer>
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
