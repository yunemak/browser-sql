// App.jsx
import FileUpload from "@/components/FileUpload/FileUpload";
import { initDB } from "@/services/databases/db";
import { useEffect, useState } from "react";
import QueryEditor from "@/components/QueryEditor/QueryEditor.jsx";
import ResultsTable from "@/components/ResultsTable/ResultsTable";
import styles from "./App.module.css";

const App = () => {
	const [db, setDb] = useState(null);
	const [conn, setConn] = useState(null);
	const [result, setResult] = useState(null);

	useEffect(() => {
		async function setupDB() {
			const { db: database, conn: connection } = await initDB();
			setDb(database);
			setConn(connection);
			const result = await connection.query("SELECT 1 + 1 AS result");
			console.log(result.toArray()[0].result);
		}

		setupDB();
	}, []);

	return (
		<div className={styles.app}>
			<div>
				{conn && db ? "Database is ready" : "Database is loading..."}
			</div>
			<p>Upload Your CSV below</p>

			<FileUpload conn={conn} db={db} />
			<QueryEditor conn={conn} setResult={setResult} />
			<ResultsTable result={result} />
		</div>
	);
};

export default App;
