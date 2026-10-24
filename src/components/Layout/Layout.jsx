import { Link, Outlet } from "react-router";

const Layout = () => {
	return (
		<>
			<nav>
				<Link to="/">Icon here</Link>
			</nav>
			<main>
				<Outlet />
			</main>
		</>
	);
};

export default Layout;
