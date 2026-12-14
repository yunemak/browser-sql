// importCSV.js
export async function importCSV(conn, db, file) {
	const tableName = file.name.replace(/\.csv$/i, "");
	const tableIdentifier = `"${tableName.replaceAll('"', '""')}"`;
	const fileIdentifier = file.name.replaceAll("'", "''");

	const buffer = new Uint8Array(await file.arrayBuffer());
	await db.registerFileBuffer(file.name, buffer);

	await conn.query(`
		CREATE OR REPLACE TABLE ${tableIdentifier} AS
        SELECT *
        FROM read_csv_auto('${fileIdentifier}')
	`);

	const result = await conn.query(
		`SELECT COUNT(*) AS total FROM ${tableIdentifier}`,
	);

	return {
		tableName: tableIdentifier,
		rowCount: Number(result.toArray()[0].total),
	};
}
