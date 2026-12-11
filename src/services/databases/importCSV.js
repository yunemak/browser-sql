// importCSV.js
export async function importCSV(conn, db, file) {
	const fileName = `upload-${Date.now()}.csv`;

	const buffer = new Uint8Array(await file.arrayBuffer());

	await db.registerFileBuffer(fileName, buffer);

	await conn.query(`
		CREATE OR REPLACE TABLE uploaded_data AS
        SELECT *
        FROM read_csv_auto('${fileName}')
	`);

	const result = await conn.query(
		"SELECT COUNT(*) AS total FROM uploaded_data",
	);

	return {
		tableName: "uploaded_data",
		rowCount: Number(result.toArray()[0].total),
		fileName: file.name,
	};
}
