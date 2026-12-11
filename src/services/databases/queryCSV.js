// queryCSV.js
export async function queryCSV(conn, query) {
	const result = await conn.query(query);
	console.table(result.toArray().map((row) => row.toJSON()));
}
