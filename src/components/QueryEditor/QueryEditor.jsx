// QueryEditor.jsx
import { useState, useEffect } from "react";
import { queryCSV } from "@/services/databases/queryCSV.js";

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
		<div>
			<h2>SQL Terminal</h2>
			<textarea
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder="Write your SQL query here"
				rows={8}
			/>
			<button onClick={executeQuery} disabled={!conn || loading}>
				{loading ? "Running..." : "Run"}
			</button>

			{error && <p>{error}</p>}
		</div>
	);
}
