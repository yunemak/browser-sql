import { NavLink, Outlet } from "react-router";
import styles from "./Layout.module.css";

const Layout = () => {
	return (
		<>
			<nav className={styles.menu}>
				<NavLink
					to="/"
					className={({ isActive }) =>
						isActive ? styles.menuLinkActive : styles.menuLink
					}
				>
					Home
				</NavLink>
				<NavLink
					to="/about"
					className={({ isActive }) =>
						isActive ? styles.menuLinkActive : styles.menuLink
					}
				>
					About
				</NavLink>
				<NavLink
					to="/app"
					className={({ isActive }) =>
						isActive ? styles.menuLinkActive : styles.menuLink
					}
				>
					App
				</NavLink>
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
