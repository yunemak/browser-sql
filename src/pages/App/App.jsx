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
	const dbStatus = !conn || !db ? "loading" : "ready";

	useEffect(() => {
		async function setupDB() {
			const { db: database, conn: connection } = await initDB();
			setDb(database);
			setConn(connection);
		}

		setupDB();
	}, []);

	return (
		<div className={styles.app}>
			<div className={`${styles.dbStatus} ${styles[dbStatus]}`}>
				<span className={styles.statusDot}></span>
				<span>
					{dbStatus === "ready"
						? "Database ready"
						: "Initializing database..."}
				</span>
			</div>
			{dbStatus !== "loading" ? (
				<>
					<p>Upload Your CSV below</p>

					<FileUpload conn={conn} db={db} />
					<QueryEditor conn={conn} setResult={setResult} />
					<ResultsTable result={result} />
				</>
			) : null}
		</div>
	);
};

export default App;
