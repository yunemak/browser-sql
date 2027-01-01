// App.jsx
import { initDB } from "@/services/databases/db";
import { useEffect, useState } from "react";
import QueryEditor from "@/components/QueryEditor/QueryEditor.jsx";
import ResultsTable from "@/components/ResultsTable/ResultsTable";
import styles from "./App.module.css";
import { importCSV } from "../../services/databases/importCSV";

const App = () => {
	const [db, setDb] = useState(null);
	const [conn, setConn] = useState(null);
	const [result, setResult] = useState(null);
	const [files, setFiles] = useState([]);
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
					<label htmlFor="import" className={styles.button} id={styles.importBtn}>
						Import
					</label>
					<input
						type="file"
						id="import"
						accept=".csv"
						hidden
						onChange={(e) => {
							const importedFiles =
								Array.from(e.target.files) ?? [];
							if (importedFiles.length == 0) return;
							if (!db || !conn) {
								console.log("Database is not ready");
							}

							setFiles((prev) => [...prev, ...importedFiles]);
							async function importCSVFiles() {
								try {
									await Promise.all(
										importedFiles.map((file) =>
											importCSV(conn, db, file),
										),
									);
								} catch (err) {
									console.error("CSV import error:", err);
								} finally {
									e.target.value = "";
								}
							}
							importCSVFiles();
						}}
					/>
					<label className={styles.button}>Export</label>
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
					{files
						? files.map((file) => (
								<li key={file.name}>{file.name}</li>
							))
						: null}
				</div>
			</div>
			<div className={styles.canvas}>
				<ResultsTable result={result} />
			</div>
			<QueryEditor conn={conn} setResult={setResult} />
		</div>
	);
};

export default App;
