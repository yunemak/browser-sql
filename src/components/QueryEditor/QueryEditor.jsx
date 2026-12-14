// QueryEditor.jsx
import { useState, useEffect } from "react";
import { queryCSV } from "@/services/databases/queryCSV.js";
import styles from "./QueryEditor.module.css";

export default function QueryEditor({ conn, setResult }) {
	const [query, setQuery] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		setResult(null);
	}, []);
	async function executeQuery() {
		if (!query.trim() || !conn) return;

		try {
			setLoading(true);
			setError("");

			const result = await queryCSV(conn, query);

			setResult(result);
		} catch (error) {
			console.error(error);
			setError(error.message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className={styles.terminalContainer}>
			<div className={styles.terminalHeader}>
				<div></div>
				<div></div>
				<div></div>
				<h2>BrowserSQL - SQL Terminal</h2>
			</div>
			<div className={styles.terminal}>
				<textarea
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="Write your SQL query here"
					rows={8}
				/>
				<button
					className={styles.runButton}
					onClick={executeQuery}
					disabled={!conn || loading}
				>
					{loading ? "Running..." : "Run"}
				</button>
			</div>
			{error && <p>{error}</p>}
		</div>
	);
}
