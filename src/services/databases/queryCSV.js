// queryCSV.js
export async function queryCSV(conn, query) {
	const result = await conn.query(query);

	return {
		columns: result.schema.fields.map((field) => field.name),
		rows: result.toArray().map((row) => row.toJSON()),
	};
}
