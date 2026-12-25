import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// Navigation
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "@/components/Layout/Layout.jsx";
import Home from "@/pages/Home/Home.jsx";
import About from "@/pages/About/About.jsx";
import App from "@/pages/App/App.jsx";

const router = createBrowserRouter(
	[
		{
			path: "/",
			element: <Layout />,
			children: [
				{
					index: true,
					element: <Home />,
				},
				{
					path: "about",
					element: <About />,
				},
				{
					path: "app",
					element: <App />,
				},
			],
		},
	],
	{
		basename: "/browser-sql",
	},
);

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>,
);
