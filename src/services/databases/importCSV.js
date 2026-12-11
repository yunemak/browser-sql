// importCSV.js
export async function importCSV(conn, db, file, setMessage) {
	try {
		setMessage("File is uploading...");
		const buffer = new Uint8Array(await file.arrayBuffer());
		await db.registerFileBuffer("uploaded.csv", buffer);
		setMessage("File upload is successfull!");
		await conn.query(
			"CREATE TABLE veri AS SELECT * FROM read_csv_auto('uploaded.csv')",
		);
	} catch (e) {
		console.log(e);
		setMessage("File upload failed!");
	}
}
