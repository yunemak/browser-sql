// ResultsTable.jsx
import styles from "./ResultsTable.module.css";

export default function ResultsTable({ result }) {
	if (!result) return null;

	const { columns, rows } = result;

	if (columns.length === 0) {
		return <p>Query executed successfully. No results to display.</p>;
	}

	return (
		<div className={styles.tableContainer}>
			<h2>Query Results</h2>
			<div className={styles.tableWrapper}>
				<table className={styles.table}>
					<thead>
						<tr>
							{columns.map((column, index) => (
								<th key={index}>{column}</th>
							))}
						</tr>
					</thead>
					<tbody>
						{rows.map((row, rowIndex) => (
							<tr key={rowIndex}>
								{columns.map((column, columnIndex) => (
									<td key={columnIndex}>
										{String(row[column] ?? "NULL")}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<p>Rows returned: {rows.length}</p>
		</div>
	);
}
