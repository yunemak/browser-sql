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
	const dbStatus = conn && db ? "ready" : "loading";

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
			<div className={styles.sidebar}>
				<div className={styles.buttons}>
					<button>Upload</button>
					<button>Export</button>
				</div>
				<div className={`${styles.dbStatus} ${styles[dbStatus]}`}>
					<span className={styles.statusDot}></span>
					<span>
						{dbStatus === "ready"
							? "Database ready"
							: "Initializing database..."}
					</span>

					{dbStatus !== "loading" ? <></> : null}
				</div>
				<div className={styles.tables}>
					<h2>Tables</h2>
				</div>
			</div>
			<div className={styles.canvas}>
				<FileUpload conn={conn} db={db} />

				<ResultsTable result={result} />
			</div>
			<QueryEditor conn={conn} setResult={setResult} />
		</div>
	);
};

export default App;
