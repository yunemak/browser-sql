// App.jsx
import FileUpload from "@/components/FileUpload/FileUpload";
import { initDB } from "@/services/databases/db";
import { useEffect, useState } from "react";

const App = () => {
	const [conn, setConn] = useState(null);

	useEffect(() => {
		async function setupDB() {
			const connection = await initDB();
			setConn(connection);
			const result = await connection.query("SELECT 1 + 1 AS result");
			console.log(result.toArray()[0].result);
		}

		setupDB();
	}, []);

	return (
		<div>
			<FileUpload />
			<div>{conn ? "Database ready" : "Database waiting"}</div>
		</div>
	);
};

export default App;
